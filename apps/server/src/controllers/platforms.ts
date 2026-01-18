import type { Request, Response, NextFunction } from "express";
import { getAllPlatforms, PLATFORMS } from "@morphie/shared/platforms";
import { success } from "../lib/response";
import { NotFoundError } from "../lib/errors";

export async function list(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const platforms = getAllPlatforms();
    success(res, platforms);
  } catch (error) {
    next(error);
  }
}

export async function getByName(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const name = req.params.name as string;
    const platform = PLATFORMS[name as keyof typeof PLATFORMS];

    if (!platform) {
      throw new NotFoundError("Platform not found");
    }

    success(res, platform);
  } catch (error) {
    next(error);
  }
}
