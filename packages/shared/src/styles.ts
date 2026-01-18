export interface Style {
  id: string;
  name: string;
  description: string;
  previewUrl?: string;
  promptModifier: string;
  negativePrompt: string;
  supportedTypes: Array<"avatar" | "emoji" | "profile_pic" | "banner">;
}

export const STYLES: Record<string, Style> = {
  realistic: {
    id: "realistic",
    name: "Realistic",
    description: "Photorealistic portraits with natural lighting and details",
    promptModifier:
      "photorealistic portrait, detailed skin texture, professional studio lighting, sharp focus, 8k uhd, high quality",
    negativePrompt:
      "cartoon, anime, illustration, painting, drawing, artificial, plastic, oversaturated",
    supportedTypes: ["avatar", "profile_pic", "banner"],
  },
  cartoon: {
    id: "cartoon",
    name: "Cartoon",
    description: "Disney/Pixar-style 3D animated characters",
    promptModifier:
      "disney pixar style, 3d animated character, vibrant colors, smooth shading, expressive features, cute, friendly",
    negativePrompt:
      "realistic, photo, photograph, ugly, deformed, noisy, blurry, low contrast",
    supportedTypes: ["avatar", "emoji", "profile_pic", "banner"],
  },
  anime: {
    id: "anime",
    name: "Anime",
    description: "Japanese anime style with expressive eyes",
    promptModifier:
      "anime style portrait, studio ghibli inspired, soft lighting, detailed eyes, clean lineart, cel shading, beautiful",
    negativePrompt:
      "realistic, 3d, photo, western cartoon, ugly, poorly drawn, bad anatomy",
    supportedTypes: ["avatar", "emoji", "profile_pic", "banner"],
  },
  minimalist: {
    id: "minimalist",
    name: "Minimalist",
    description: "Simple, clean flat illustrations",
    promptModifier:
      "minimalist flat illustration, simple shapes, solid colors, clean lines, modern design, geometric, vector art style",
    negativePrompt:
      "detailed, complex, realistic, 3d, gradients, shadows, texture, noisy",
    supportedTypes: ["avatar", "emoji", "profile_pic", "banner"],
  },
  pixel: {
    id: "pixel",
    name: "Pixel Art",
    description: "Retro gaming-inspired pixel art style",
    promptModifier:
      "pixel art style, 32-bit, retro gaming aesthetic, limited color palette, crisp pixels, nostalgic, 8-bit inspired",
    negativePrompt:
      "smooth, anti-aliased, realistic, 3d, high resolution, blurry, gradients",
    supportedTypes: ["avatar", "emoji", "profile_pic"],
  },
  "3d": {
    id: "3d",
    name: "3D Render",
    description: "High-quality 3D rendered characters",
    promptModifier:
      "octane render, 3d rendered character, subsurface scattering, studio lighting, highly detailed, volumetric lighting, unreal engine 5",
    negativePrompt:
      "2d, flat, drawing, sketch, low quality, blurry, pixelated, anime",
    supportedTypes: ["avatar", "profile_pic", "banner"],
  },
  watercolor: {
    id: "watercolor",
    name: "Watercolor",
    description: "Soft watercolor painting aesthetic",
    promptModifier:
      "watercolor painting style, soft edges, artistic brush strokes, pastel colors, delicate, ethereal, hand-painted look",
    negativePrompt:
      "digital, sharp edges, realistic, 3d, hard lines, oversaturated, noisy",
    supportedTypes: ["avatar", "profile_pic", "banner"],
  },
  comic: {
    id: "comic",
    name: "Comic Book",
    description: "Bold comic book style with strong outlines",
    promptModifier:
      "comic book style, bold outlines, halftone dots, dynamic, vibrant colors, pop art inspired, graphic novel aesthetic",
    negativePrompt:
      "realistic, soft, blurry, muted colors, no outlines, photograph",
    supportedTypes: ["avatar", "emoji", "profile_pic", "banner"],
  },
} as const;

export type StyleId = keyof typeof STYLES;

export function getStyle(styleId: string): Style | null {
  return STYLES[styleId] ?? null;
}

export function getAllStyles(): Style[] {
  return Object.values(STYLES);
}

export function getStylesForType(
  type: "avatar" | "emoji" | "profile_pic" | "banner"
): Style[] {
  return Object.values(STYLES).filter((style) =>
    style.supportedTypes.includes(type)
  );
}

export function buildPrompt(
  basePrompt: string,
  styleId: string,
  options?: {
    backgroundColor?: string;
    expression?: string;
    accessories?: string[];
  }
): { prompt: string; negativePrompt: string } {
  const style = getStyle(styleId);
  if (!style) {
    throw new Error(`Unknown style: ${styleId}`);
  }

  let prompt = `${basePrompt}, ${style.promptModifier}`;

  if (options?.backgroundColor) {
    prompt += `, ${options.backgroundColor} background`;
  }

  if (options?.expression) {
    prompt += `, ${options.expression} expression`;
  }

  if (options?.accessories?.length) {
    prompt += `, wearing ${options.accessories.join(", ")}`;
  }

  return {
    prompt,
    negativePrompt: style.negativePrompt,
  };
}
