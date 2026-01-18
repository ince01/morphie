import type { Request, Response, NextFunction } from "express";
import { getAllStyles, getStyle } from "@morphie/shared/styles";
import { success } from "../lib/response";
import { NotFoundError } from "../lib/errors";

export async function list(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const styles = getAllStyles();
    success(res, styles);
  } catch (error) {
    next(error);
  }
}

export async function getById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = req.params.id as string;
    const style = getStyle(id);

    if (!style) {
      throw new NotFoundError("Style not found");
    }

    success(res, style);
  } catch (error) {
    next(error);
  }
}
