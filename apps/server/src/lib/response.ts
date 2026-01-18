import type { Response } from "express";
import type { ApiResponse, ApiError } from "@morphie/shared";

export function success<T>(
  res: Response,
  data: T,
  meta?: ApiResponse<T>["meta"],
  status = 200
): void {
  res.status(status).json({
    success: true,
    data,
    ...(meta && { meta }),
  } satisfies ApiResponse<T>);
}

export function created<T>(res: Response, data: T): void {
  success(res, data, undefined, 201);
}

export function noContent(res: Response): void {
  res.status(204).end();
}

export function paginated<T>(
  res: Response,
  data: T[],
  pagination: {
    total?: number;
    limit: number;
    cursor?: string;
    nextCursor?: string;
    hasMore: boolean;
  }
): void {
  success(res, data, { pagination });
}

export function error(
  res: Response,
  code: string,
  message: string,
  status: number,
  details?: ApiError["error"]["details"]
): void {
  res.status(status).json({
    success: false,
    error: {
      code,
      message,
      ...(details && { details }),
    },
  } satisfies ApiError);
}

export function badRequest(
  res: Response,
  message: string,
  details?: ApiError["error"]["details"]
): void {
  error(res, "BAD_REQUEST", message, 400, details);
}

export function unauthorized(res: Response, message = "Unauthorized"): void {
  error(res, "UNAUTHORIZED", message, 401);
}

export function forbidden(res: Response, message = "Forbidden"): void {
  error(res, "FORBIDDEN", message, 403);
}

export function notFound(res: Response, message = "Resource not found"): void {
  error(res, "NOT_FOUND", message, 404);
}

export function validationError(
  res: Response,
  details: ApiError["error"]["details"]
): void {
  error(res, "VALIDATION_ERROR", "Invalid input data", 422, details);
}

export function internalError(
  res: Response,
  message = "Internal server error"
): void {
  error(res, "INTERNAL_ERROR", message, 500);
}
