export interface PlatformVariant {
  name: string;
  width: number;
  height: number;
  format: "png" | "jpg" | "webp";
  aspectRatio: string;
}

export interface Platform {
  id: string;
  name: string;
  icon: string;
  variants: Record<string, PlatformVariant>;
}

export const PLATFORMS: Record<string, Platform> = {
  facebook: {
    id: "facebook",
    name: "Facebook",
    icon: "facebook",
    variants: {
      profile: {
        name: "Profile Picture",
        width: 170,
        height: 170,
        format: "png",
        aspectRatio: "1:1",
      },
      cover: {
        name: "Cover Photo",
        width: 820,
        height: 312,
        format: "png",
        aspectRatio: "205:78",
      },
    },
  },
  instagram: {
    id: "instagram",
    name: "Instagram",
    icon: "instagram",
    variants: {
      profile: {
        name: "Profile Picture",
        width: 320,
        height: 320,
        format: "png",
        aspectRatio: "1:1",
      },
      post: {
        name: "Post (Square)",
        width: 1080,
        height: 1080,
        format: "png",
        aspectRatio: "1:1",
      },
      story: {
        name: "Story",
        width: 1080,
        height: 1920,
        format: "png",
        aspectRatio: "9:16",
      },
      postPortrait: {
        name: "Post (Portrait)",
        width: 1080,
        height: 1350,
        format: "png",
        aspectRatio: "4:5",
      },
    },
  },
  twitter: {
    id: "twitter",
    name: "X (Twitter)",
    icon: "twitter",
    variants: {
      profile: {
        name: "Profile Picture",
        width: 400,
        height: 400,
        format: "png",
        aspectRatio: "1:1",
      },
      header: {
        name: "Header",
        width: 1500,
        height: 500,
        format: "png",
        aspectRatio: "3:1",
      },
    },
  },
  linkedin: {
    id: "linkedin",
    name: "LinkedIn",
    icon: "linkedin",
    variants: {
      profile: {
        name: "Profile Picture",
        width: 400,
        height: 400,
        format: "png",
        aspectRatio: "1:1",
      },
      background: {
        name: "Background",
        width: 1584,
        height: 396,
        format: "png",
        aspectRatio: "4:1",
      },
    },
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    icon: "tiktok",
    variants: {
      profile: {
        name: "Profile Picture",
        width: 200,
        height: 200,
        format: "png",
        aspectRatio: "1:1",
      },
    },
  },
  youtube: {
    id: "youtube",
    name: "YouTube",
    icon: "youtube",
    variants: {
      profile: {
        name: "Profile Picture",
        width: 800,
        height: 800,
        format: "png",
        aspectRatio: "1:1",
      },
      banner: {
        name: "Channel Banner",
        width: 2560,
        height: 1440,
        format: "png",
        aspectRatio: "16:9",
      },
    },
  },
  discord: {
    id: "discord",
    name: "Discord",
    icon: "discord",
    variants: {
      avatar: {
        name: "Avatar",
        width: 512,
        height: 512,
        format: "png",
        aspectRatio: "1:1",
      },
      banner: {
        name: "Profile Banner",
        width: 600,
        height: 240,
        format: "png",
        aspectRatio: "5:2",
      },
    },
  },
  whatsapp: {
    id: "whatsapp",
    name: "WhatsApp",
    icon: "whatsapp",
    variants: {
      profile: {
        name: "Profile Picture",
        width: 500,
        height: 500,
        format: "png",
        aspectRatio: "1:1",
      },
    },
  },
  snapchat: {
    id: "snapchat",
    name: "Snapchat",
    icon: "snapchat",
    variants: {
      profile: {
        name: "Profile Picture",
        width: 320,
        height: 320,
        format: "png",
        aspectRatio: "1:1",
      },
    },
  },
  pinterest: {
    id: "pinterest",
    name: "Pinterest",
    icon: "pinterest",
    variants: {
      profile: {
        name: "Profile Picture",
        width: 165,
        height: 165,
        format: "png",
        aspectRatio: "1:1",
      },
      boardCover: {
        name: "Board Cover",
        width: 222,
        height: 150,
        format: "png",
        aspectRatio: "37:25",
      },
    },
  },
} as const;

export type PlatformId = keyof typeof PLATFORMS;

export function getPlatformVariant(
  platformId: string,
  variantId: string
): PlatformVariant | null {
  const platform = PLATFORMS[platformId];
  if (!platform) return null;
  return platform.variants[variantId] ?? null;
}

export function getAllPlatforms(): Platform[] {
  return Object.values(PLATFORMS);
}

export function getProfilePlatforms(): Platform[] {
  return Object.values(PLATFORMS).filter((p) => "profile" in p.variants);
}

export function getBannerPlatforms(): Platform[] {
  return Object.values(PLATFORMS).filter(
    (p) =>
      "cover" in p.variants ||
      "header" in p.variants ||
      "banner" in p.variants ||
      "background" in p.variants
  );
}
