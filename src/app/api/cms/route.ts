import { NextRequest, NextResponse } from "next/server";
import { CLOUDINARY_CONFIG, getCloudinaryBasicAuth } from "@/lib/cloudinary";
import { DEFAULT_SITE_CONTENT } from "@/config/defaultContent";
import type { SiteContent } from "@/types/cms";

const CMS_PREFIX = "nestovilla_cms_revs_v1";

async function searchCmsRevCount(): Promise<number> {
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/resources/search`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${getCloudinaryBasicAuth()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        expression: `resource_type:raw AND public_id:${CMS_PREFIX}/*`,
      }),
      cache: "no-store",
    }
  );
  if (!res.ok) return 0;
  const data = await res.json();
  return typeof data?.total_count === "number" ? data.total_count : 0;
}

export async function GET() {
  try {
    const revCount = await searchCmsRevCount();
    if (revCount === 0) {
      return NextResponse.json({
        content: DEFAULT_SITE_CONTENT,
        source: "default",
      });
    }

    const url = `https://res.cloudinary.com/${CLOUDINARY_CONFIG.cloudName}/raw/upload/${CMS_PREFIX}/rev_${revCount}.json`;
    const jsonRes = await fetch(url, { cache: "no-store" });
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
      url,
      version: revCount,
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

    let slot = (await searchCmsRevCount()) + 1;
    const jsonBlob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });

    for (let attempt = 0; attempt < 10; attempt++) {
      const publicId = `${CMS_PREFIX}/rev_${slot}.json`;
      const uploadBody = new FormData();
      uploadBody.append("file", jsonBlob, `rev_${slot}.json`);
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

      if (!data?.existing) {
        return NextResponse.json({
          ok: true,
          url: data.secure_url,
          version: slot,
        });
      }
      slot += 1;
    }

    return NextResponse.json(
      { error: "Could not allocate unique CMS revision slot." },
      { status: 500 }
    );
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
