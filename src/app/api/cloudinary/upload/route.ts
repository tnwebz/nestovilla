import { NextRequest, NextResponse } from "next/server";
import { CLOUDINARY_CONFIG } from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const password = formData.get("password")?.toString() ?? "";

    if (password !== CLOUDINARY_CONFIG.adminPassword) {
      return NextResponse.json(
        { error: "Invalid admin password." },
        { status: 401 }
      );
    }

    const file = formData.get("file");
    if (!file || !(file instanceof Blob)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    const folder =
      formData.get("folder")?.toString() || CLOUDINARY_CONFIG.uploadPreset;

    const uploadBody = new FormData();
    uploadBody.append("file", file);
    uploadBody.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);
    uploadBody.append("folder", folder);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`,
      {
        method: "POST",
        body: uploadBody,
      }
    );

    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error?.message || "Cloudinary upload failed." },
        { status: res.status }
      );
    }

    return NextResponse.json({
      url: data.secure_url,
      publicId: data.public_id,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Unexpected upload failure.",
      },
      { status: 500 }
    );
  }
}
