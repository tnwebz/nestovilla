import crypto from "crypto";

export const CLOUDINARY_CONFIG = {
  cloudName: "weqs3hzv",
  apiKey: "615747115714189",
  apiSecret: "6cURFL-7huG0wxSl0F_IAanAK8o",
  uploadPreset: "nestovilla_ecr",
  cmsRawPublicId: "nestovilla_cms/site-content.json",
  adminPassword: "1993",
};

/**
 * Generates a Cloudinary SHA-1 signature for signed server uploads.
 */
export function signCloudinaryParams(
  params: Record<string, string | number | boolean>
): string {
  const sorted = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return crypto
    .createHash("sha1")
    .update(`${sorted}${CLOUDINARY_CONFIG.apiSecret}`)
    .digest("hex");
}

export function getCloudinaryBasicAuth(): string {
  return Buffer.from(
    `${CLOUDINARY_CONFIG.apiKey}:${CLOUDINARY_CONFIG.apiSecret}`
  ).toString("base64");
}
