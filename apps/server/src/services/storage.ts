import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

// Initialize S3 client (works with R2, S3, MinIO, etc.)
const s3Client = new S3Client({
  region: "auto",
  endpoint: process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
  },
});

const BUCKET_NAME = process.env.S3_BUCKET_NAME || "morphie-uploads";
const PUBLIC_URL = process.env.S3_PUBLIC_URL || "";

export async function uploadBuffer(
  buffer: Buffer,
  key: string,
  contentType: string
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentType: contentType,
  });

  await s3Client.send(command);
  return getPublicUrl(key);
}

export async function uploadFromUrl(
  url: string,
  key: string,
  contentType: string
): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch image from URL: ${url}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  return uploadBuffer(buffer, key, contentType);
}

export async function deleteFile(key: string): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
  });

  await s3Client.send(command);
}

export function getPublicUrl(key: string): string {
  if (PUBLIC_URL) {
    return `${PUBLIC_URL}/${key}`;
  }
  // Fallback to S3-style URL
  return `${process.env.S3_ENDPOINT}/${BUCKET_NAME}/${key}`;
}

export function getKeyFromUrl(url: string): string | null {
  if (!url.includes(BUCKET_NAME)) {
    return null;
  }
  const parts = url.split(`${BUCKET_NAME}/`);
  return parts[1] || null;
}
