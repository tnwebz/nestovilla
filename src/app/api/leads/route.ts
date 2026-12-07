import { NextRequest, NextResponse } from "next/server";
import { CLOUDINARY_CONFIG, getCloudinaryBasicAuth } from "@/lib/cloudinary";
import type { PhoneLead } from "@/types/cms";

const LEADS_PREFIX = "nestovilla_leads_v1";
const OPS_PREFIX = "nestovilla_leads_ops_v1";

interface LeadOp {
  type: "delete" | "markAllRead";
  id?: string;
  at: string;
}

async function searchCount(prefix: string): Promise<number> {
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/resources/search`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${getCloudinaryBasicAuth()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        expression: `resource_type:raw AND public_id:${prefix}/*`,
      }),
      cache: "no-store",
    }
  );
  if (!res.ok) return 0;
  const data = await res.json();
  return typeof data?.total_count === "number" ? data.total_count : 0;
}

async function fetchRawJson<T>(publicId: string): Promise<T | null> {
  try {
    const res = await fetch(
      `https://res.cloudinary.com/${CLOUDINARY_CONFIG.cloudName}/raw/upload/${publicId}`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function uploadUniqueJson(
  prefix: string,
  filePrefix: string,
  payload: unknown
): Promise<string> {
  let slot = (await searchCount(prefix)) + 1;

  for (let attempt = 0; attempt < 10; attempt++) {
    const publicId = `${prefix}/${filePrefix}_${slot}.json`;
    const blob = new Blob([JSON.stringify(payload)], {
      type: "application/json",
    });
    const fd = new FormData();
    fd.append("file", blob, `${filePrefix}_${slot}.json`);
    fd.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);
    fd.append("public_id", publicId);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/raw/upload`,
      { method: "POST", body: fd }
    );
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error?.message || "Cloudinary upload failed.");
    }
    if (!data?.existing) {
      return data.secure_url as string;
    }
    slot += 1;
  }

  throw new Error("Could not allocate unique Cloudinary slot.");
}

async function loadAllLeads(): Promise<PhoneLead[]> {
  const [leadCount, opCount] = await Promise.all([
    searchCount(LEADS_PREFIX),
    searchCount(OPS_PREFIX),
  ]);

  if (leadCount === 0) return [];

  const leadPromises = Array.from({ length: leadCount }, (_, idx) =>
    fetchRawJson<PhoneLead>(`${LEADS_PREFIX}/lead_${idx + 1}.json`)
  );
  const opPromises = Array.from({ length: opCount }, (_, idx) =>
    fetchRawJson<LeadOp>(`${OPS_PREFIX}/op_${idx + 1}.json`)
  );

  const [rawLeads, rawOps] = await Promise.all([
    Promise.all(leadPromises),
    Promise.all(opPromises),
  ]);

  const deletedIds = new Set<string>();
  let lastReadAt = 0;

  for (const op of rawOps) {
    if (!op) continue;
    if (op.type === "delete" && op.id) {
      deletedIds.add(op.id);
    } else if (op.type === "markAllRead" && op.at) {
      const ts = Date.parse(op.at);
      if (!Number.isNaN(ts) && ts > lastReadAt) {
        lastReadAt = ts;
      }
    }
  }

  const leads: PhoneLead[] = [];
  for (const item of rawLeads) {
    if (!item || !item.id || deletedIds.has(item.id)) continue;
    const createdTs = Date.parse(item.createdAt);
    const isRead =
      !item.unread || (!Number.isNaN(createdTs) && createdTs <= lastReadAt);
    leads.push({
      ...item,
      unread: !isRead,
    });
  }

  // Newest first
  return leads.reverse();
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

  const leads = await loadAllLeads();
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

    const newLead: PhoneLead = {
      id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      phone: rawPhone,
      createdAt: new Date().toISOString(),
      unread: true,
    };

    const url = await uploadUniqueJson(LEADS_PREFIX, "lead", newLead);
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

    if (body?.action === "markAllRead") {
      const op: LeadOp = { type: "markAllRead", at: new Date().toISOString() };
      await uploadUniqueJson(OPS_PREFIX, "op", op);
      return NextResponse.json({ ok: true });
    }

    if (body?.action === "delete" && typeof body?.id === "string") {
      const op: LeadOp = {
        type: "delete",
        id: body.id,
        at: new Date().toISOString(),
      };
      await uploadUniqueJson(OPS_PREFIX, "op", op);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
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
