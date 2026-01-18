import Replicate from "replicate";
import type { CreateCreationInput } from "@morphie/shared";
import { buildPrompt } from "@morphie/shared/styles";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

// Model configurations
const MODELS = {
  // Fast, high-quality general purpose
  "flux-schnell": "black-forest-labs/flux-schnell",
  // Higher quality, slower
  "flux-pro": "black-forest-labs/flux-1.1-pro",
  // Good for avatars from photos
  "instant-id": "zsxkib/instant-id",
  // SDXL for variety
  sdxl: "stability-ai/sdxl",
} as const;

interface GenerationResult {
  outputUrl: string;
  thumbnailUrl: string;
}

export async function generateImage(
  input: CreateCreationInput
): Promise<GenerationResult> {
  const { prompt, negativePrompt } = buildPrompt(
    input.prompt,
    input.style,
    input.options
  );

  // Choose model based on generation type
  let modelId: string = MODELS["flux-schnell"];
  const modelInput: Record<string, unknown> = {
    prompt,
    negative_prompt: negativePrompt,
    num_outputs: 1,
    output_format: "png",
  };

  // Adjust settings based on type
  switch (input.type) {
    case "avatar":
    case "profile_pic":
      modelInput.aspect_ratio = "1:1";
      modelInput.width = 1024;
      modelInput.height = 1024;
      break;
    case "emoji":
      modelInput.aspect_ratio = "1:1";
      modelInput.width = 512;
      modelInput.height = 512;
      // Add transparent background instruction
      modelInput.prompt = `${prompt}, transparent background, isolated subject, PNG with alpha`;
      break;
    case "banner":
      modelInput.aspect_ratio = "16:9";
      modelInput.width = 1920;
      modelInput.height = 1080;
      break;
  }

  // If source image provided, use image-to-image
  if (input.sourceImage) {
    modelId = MODELS["instant-id"];
    modelInput.image = input.sourceImage;
  }

  try {
    const output = await replicate.run(modelId as `${string}/${string}`, {
      input: modelInput,
    });

    // Replicate returns array of URLs or single URL
    const outputUrl = Array.isArray(output) ? output[0] : output;

    if (typeof outputUrl !== "string") {
      throw new Error("Unexpected output format from Replicate");
    }

    // For now, use the same URL for thumbnail
    // In production, you'd resize and store separately
    return {
      outputUrl,
      thumbnailUrl: outputUrl,
    };
  } catch (error) {
    console.error("Replicate generation error:", error);
    throw new Error("Failed to generate image");
  }
}

export async function getGenerationStatus(predictionId: string) {
  return replicate.predictions.get(predictionId);
}
