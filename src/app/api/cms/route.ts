import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { CLOUDINARY_CONFIG } from "@/lib/cloudinary";
import { DEFAULT_SITE_CONTENT } from "@/config/defaultContent";
import type { SiteContent } from "@/types/cms";

interface CmsPointer {
  url: string;
  version?: number;
  updatedAt?: string;
}

const POINTER_PATH = path.join(process.cwd(), ".nestovilla-cms-pointer.json");
let memoryPointer: CmsPointer | null = null;

async function readPointer(): Promise<CmsPointer | null> {
  if (memoryPointer?.url) return memoryPointer;
  try {
    const raw = await fs.readFile(POINTER_PATH, "utf8");
    const parsed = JSON.parse(raw) as CmsPointer;
    if (parsed?.url) {
      memoryPointer = parsed;
      return parsed;
    }
  } catch {
    // Pointer file not created yet
  }
  return null;
}

async function writePointer(pointer: CmsPointer): Promise<void> {
  memoryPointer = pointer;
  try {
    await fs.writeFile(POINTER_PATH, JSON.stringify(pointer, null, 2), "utf8");
  } catch {
    // Ignore read-only filesystem errors in serverless environments
  }
}

export async function GET() {
  try {
    const pointer = await readPointer();
    if (!pointer?.url) {
      return NextResponse.json({
        content: DEFAULT_SITE_CONTENT,
        source: "default",
      });
    }

    const jsonRes = await fetch(pointer.url, {
      cache: "no-store",
    });
    if (!jsonRes.ok) {
      return NextResponse.json({
        content: DEFAULT_SITE_CONTENT,
        source: "default",
      });
    }

    const saved = (await jsonRes.json()) as Partial<SiteContent>;
    const merged: SiteContent = {
      ...DEFAULT_SITE_CONTENT,
      ...saved,
      about: { ...DEFAULT_SITE_CONTENT.about, ...(saved.about ?? {}) },
      discoverSpaces: {
        ...DEFAULT_SITE_CONTENT.discoverSpaces,
        ...(saved.discoverSpaces ?? {}),
      },
      location: { ...DEFAULT_SITE_CONTENT.location, ...(saved.location ?? {}) },
      reviews: { ...DEFAULT_SITE_CONTENT.reviews, ...(saved.reviews ?? {}) },
      chatWithUs: {
        ...DEFAULT_SITE_CONTENT.chatWithUs,
        ...(saved.chatWithUs ?? {}),
      },
      nearbyAttractions: {
        ...DEFAULT_SITE_CONTENT.nearbyAttractions,
        ...(saved.nearbyAttractions ?? {}),
      },
      contact: { ...DEFAULT_SITE_CONTENT.contact, ...(saved.contact ?? {}) },
      footer: { ...DEFAULT_SITE_CONTENT.footer, ...(saved.footer ?? {}) },
    };

    return NextResponse.json({
      content: merged,
      source: "cloudinary",
      url: pointer.url,
      version: pointer.version,
    });
  } catch {
    return NextResponse.json({
      content: DEFAULT_SITE_CONTENT,
      source: "default",
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const password = body?.password;
    const content = body?.content as SiteContent | undefined;

    if (password !== CLOUDINARY_CONFIG.adminPassword) {
      return NextResponse.json(
        { error: "Invalid admin password." },
        { status: 401 }
      );
    }

    if (!content) {
      return NextResponse.json(
        { error: "Missing site content payload." },
        { status: 400 }
      );
    }

    const publicId = `nestovilla_cms_site_content_${Date.now()}.json`;

    const jsonBlob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });

    const uploadBody = new FormData();
    uploadBody.append("file", jsonBlob, "site-content.json");
    uploadBody.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);
    uploadBody.append("public_id", publicId);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/raw/upload`,
      {
        method: "POST",
        body: uploadBody,
      }
    );

    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error?.message || "Failed to save CMS to Cloudinary." },
        { status: res.status }
      );
    }

    await writePointer({
      url: data.secure_url,
      version: data.version,
      updatedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      url: data.secure_url,
      version: data.version,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Unexpected CMS save failure.",
      },
      { status: 500 }
    );
  }
}
