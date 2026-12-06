import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { CLOUDINARY_CONFIG } from "@/lib/cloudinary";
import type { PhoneLead } from "@/types/cms";

interface LeadsPointer {
  url: string;
  updatedAt?: string;
}

const LEADS_POINTER_PATH = path.join(
  process.cwd(),
  ".nestovilla-leads-pointer.json"
);
let memoryLeadsPointer: LeadsPointer | null = null;

async function readLeadsPointer(): Promise<LeadsPointer | null> {
  if (memoryLeadsPointer?.url) return memoryLeadsPointer;
  try {
    const raw = await fs.readFile(LEADS_POINTER_PATH, "utf8");
    const parsed = JSON.parse(raw) as LeadsPointer;
    if (parsed?.url) {
      memoryLeadsPointer = parsed;
      return parsed;
    }
  } catch {
    // Pointer file not created yet
  }
  return null;
}

async function writeLeadsPointer(pointer: LeadsPointer): Promise<void> {
  memoryLeadsPointer = pointer;
  try {
    await fs.writeFile(
      LEADS_POINTER_PATH,
      JSON.stringify(pointer, null, 2),
      "utf8"
    );
  } catch {
    // Ignore read-only filesystem errors
  }
}

async function fetchStoredLeads(): Promise<PhoneLead[]> {
  const pointer = await readLeadsPointer();
  if (!pointer?.url) return [];
  try {
    const res = await fetch(pointer.url, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? (data as PhoneLead[]) : [];
  } catch {
    return [];
  }
}

async function saveLeadsToCloudinary(leads: PhoneLead[]): Promise<string> {
  const publicId = `nestovilla_cms_leads_${Date.now()}.json`;
  const jsonBlob = new Blob([JSON.stringify(leads, null, 2)], {
    type: "application/json",
  });

  const uploadBody = new FormData();
  uploadBody.append("file", jsonBlob, "leads.json");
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
  if (!res.ok || !data?.secure_url) {
    throw new Error(
      data?.error?.message || "Failed to save leads to Cloudinary."
    );
  }

  await writeLeadsPointer({
    url: data.secure_url,
    updatedAt: new Date().toISOString(),
  });

  return data.secure_url as string;
}

export async function GET(req: NextRequest) {
  const password =
    req.headers.get("x-admin-password") ??
    req.nextUrl.searchParams.get("password") ??
    "";

  if (password !== CLOUDINARY_CONFIG.adminPassword) {
    return NextResponse.json(
      { error: "Invalid admin password." },
      { status: 401 }
    );
  }

  const leads = await fetchStoredLeads();
  return NextResponse.json({ leads });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawPhone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const digitsOnly = rawPhone.replace(/\D/g, "");

    if (digitsOnly.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    const existing = await fetchStoredLeads();
    const newLead: PhoneLead = {
      id: `lead-${Date.now()}`,
      phone: rawPhone,
      createdAt: new Date().toISOString(),
      unread: true,
    };

    const nextLeads = [newLead, ...existing];
    const url = await saveLeadsToCloudinary(nextLeads);

    return NextResponse.json({ ok: true, lead: newLead, url });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to record phone lead.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const password = body?.password ?? "";

    if (password !== CLOUDINARY_CONFIG.adminPassword) {
      return NextResponse.json(
        { error: "Invalid admin password." },
        { status: 401 }
      );
    }

    const existing = await fetchStoredLeads();
    let nextLeads = existing;

    if (body?.action === "markAllRead") {
      nextLeads = existing.map((l) => ({ ...l, unread: false }));
    } else if (body?.action === "delete" && typeof body?.id === "string") {
      nextLeads = existing.filter((l) => l.id !== body.id);
    } else {
      return NextResponse.json({ error: "Invalid action." }, { status: 400 });
    }

    await saveLeadsToCloudinary(nextLeads);
    return NextResponse.json({ ok: true, leads: nextLeads });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to update leads.",
      },
      { status: 500 }
    );
  }
}
