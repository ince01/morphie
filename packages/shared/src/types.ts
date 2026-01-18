import { z } from "zod";

// ============================================================================
// Enums
// ============================================================================

export const CreationType = z.enum([
  "avatar",
  "emoji",
  "profile_pic",
  "banner",
]);
export type CreationType = z.infer<typeof CreationType>;

export const ExportStatus = z.enum([
  "pending",
  "processing",
  "completed",
  "failed",
]);
export type ExportStatus = z.infer<typeof ExportStatus>;

// ============================================================================
// API Request Schemas
// ============================================================================

export const CreateCreationSchema = z.object({
  type: CreationType,
  prompt: z.string().min(1).max(1000),
  style: z.string().min(1),
  sourceImage: z.string().optional(),
  options: z
    .object({
      backgroundColor: z.string().optional(),
      expression: z.string().optional(),
      accessories: z.array(z.string()).optional(),
    })
    .optional(),
});
export type CreateCreationInput = z.infer<typeof CreateCreationSchema>;

export const UpdateCreationSchema = z.object({
  metadata: z.record(z.unknown()).optional(),
});
export type UpdateCreationInput = z.infer<typeof UpdateCreationSchema>;

export const CreateCollectionSchema = z.object({
  name: z.string().min(1).max(100),
});
export type CreateCollectionInput = z.infer<typeof CreateCollectionSchema>;

export const UpdateCollectionSchema = z.object({
  name: z.string().min(1).max(100),
});
export type UpdateCollectionInput = z.infer<typeof UpdateCollectionSchema>;

export const AddToCollectionSchema = z.object({
  creationIds: z.array(z.string().uuid()).min(1),
});
export type AddToCollectionInput = z.infer<typeof AddToCollectionSchema>;

export const CreateExportSchema = z.object({
  creationId: z.string().uuid(),
  platforms: z
    .array(
      z.object({
        name: z.string(),
        variant: z.string(),
      })
    )
    .min(1),
  format: z.enum(["zip", "individual"]).default("individual"),
});
export type CreateExportInput = z.infer<typeof CreateExportSchema>;

// ============================================================================
// API Query Schemas
// ============================================================================

export const PaginationSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.string().optional(),
});
export type PaginationInput = z.infer<typeof PaginationSchema>;

export const CreationsQuerySchema = PaginationSchema.extend({
  type: z
    .string()
    .transform((val) => val.split(","))
    .pipe(z.array(CreationType))
    .optional(),
  style: z
    .string()
    .transform((val) => val.split(","))
    .optional(),
  sort: z.enum(["createdAt"]).default("createdAt"),
  order: z.enum(["asc", "desc"]).default("desc"),
  search: z.string().optional(),
});
export type CreationsQueryInput = z.infer<typeof CreationsQuerySchema>;

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  success: true;
  data: T;
  meta?: {
    pagination?: {
      total?: number;
      limit: number;
      cursor?: string;
      nextCursor?: string;
      hasMore: boolean;
    };
  };
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Array<{ field: string; message: string }>;
  };
}

export type ApiResult<T> = ApiResponse<T> | ApiError;

// ============================================================================
// Entity Types
// ============================================================================

export interface User {
  id: string;
  name: string;
  email: string;
  image: string | null;
  credits: number;
  createdAt: string;
}

export interface Creation {
  id: string;
  userId: string;
  type: CreationType;
  prompt: string;
  style: string;
  sourceImage: string | null;
  outputUrl: string;
  thumbnailUrl: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface Collection {
  id: string;
  userId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  creationCount?: number;
}

export interface Export {
  id: string;
  userId: string;
  creationId: string;
  platforms: Array<{ name: string; variant: string; url?: string }>;
  status: ExportStatus;
  downloadUrl: string | null;
  expiresAt: string | null;
  createdAt: string;
}
