import sharp from "sharp";
import { db, eq } from "../db";
import { exports as exportsTable } from "../db/schema";
import {
  getPlatformVariant,
  type PlatformVariant,
} from "@morphie/shared/platforms";
import { uploadBuffer, getPublicUrl } from "./storage";

interface ExportPlatform {
  name: string;
  variant: string;
  url?: string;
}

export async function processExport(
  exportId: string,
  sourceUrl: string,
  platforms: ExportPlatform[]
): Promise<void> {
  try {
    // Update status to processing
    await db
      .update(exportsTable)
      .set({ status: "processing" })
      .where(eq(exportsTable.id, exportId));

    // Fetch the source image
    const response = await fetch(sourceUrl);
    if (!response.ok) {
      throw new Error("Failed to fetch source image");
    }
    const imageBuffer = Buffer.from(await response.arrayBuffer());

    // Process each platform variant
    const processedPlatforms: ExportPlatform[] = [];

    for (const platform of platforms) {
      const variant = getPlatformVariant(platform.name, platform.variant);
      if (!variant) {
        console.warn(
          `Unknown platform variant: ${platform.name}/${platform.variant}`
        );
        continue;
      }

      const resizedBuffer = await resizeImage(imageBuffer, variant);
      const filename = `exports/${exportId}/${platform.name}-${platform.variant}.${variant.format}`;
      await uploadBuffer(resizedBuffer, filename, `image/${variant.format}`);

      processedPlatforms.push({
        name: platform.name,
        variant: platform.variant,
        url: getPublicUrl(filename),
      });
    }

    // Update export record with completed status and URLs
    await db
      .update(exportsTable)
      .set({
        status: "completed",
        platforms: processedPlatforms,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      })
      .where(eq(exportsTable.id, exportId));
  } catch (error) {
    console.error("Export processing error:", error);

    // Update status to failed
    await db
      .update(exportsTable)
      .set({ status: "failed" })
      .where(eq(exportsTable.id, exportId));
  }
}

async function resizeImage(
  buffer: Buffer,
  variant: PlatformVariant
): Promise<Buffer> {
  let sharpInstance = sharp(buffer);

  // Resize with smart cropping (focus on center/faces)
  sharpInstance = sharpInstance.resize(variant.width, variant.height, {
    fit: "cover",
    position: "attention", // Smart cropping
  });

  // Convert to appropriate format
  switch (variant.format) {
    case "png":
      return sharpInstance.png({ quality: 90 }).toBuffer();
    case "jpg":
      return sharpInstance.jpeg({ quality: 90 }).toBuffer();
    case "webp":
      return sharpInstance.webp({ quality: 90 }).toBuffer();
    default:
      return sharpInstance.png().toBuffer();
  }
}
