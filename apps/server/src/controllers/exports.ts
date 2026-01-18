import type { Request, Response, NextFunction } from "express";
import { db, eq } from "../db";
import { exports as exportsTable, creations } from "../db/schema";
import type { CreateExportInput } from "@morphie/shared";
import { success, created } from "../lib/response";
import { NotFoundError, ForbiddenError } from "../lib/errors";
import { processExport } from "../services/export";

export async function create(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = req.body as CreateExportInput;

    // Verify creation ownership
    const creation = await db.query.creations.findFirst({
      where: eq(creations.id, input.creationId),
      columns: { userId: true, outputUrl: true },
    });

    if (!creation) {
      throw new NotFoundError("Creation not found");
    }

    if (creation.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this creation");
    }

    // Create export record
    const [exportRecord] = await db
      .insert(exportsTable)
      .values({
        userId: req.user!.id,
        creationId: input.creationId,
        platforms: input.platforms,
        status: "pending",
      })
      .returning();

    if (!exportRecord) {
      throw new Error("Failed to create export record");
    }

    // Process export asynchronously
    processExport(exportRecord.id, creation.outputUrl, input.platforms).catch(
      console.error
    );

    created(res, exportRecord);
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

    const exportRecord = await db.query.exports.findFirst({
      where: eq(exportsTable.id, id),
    });

    if (!exportRecord) {
      throw new NotFoundError("Export not found");
    }

    if (exportRecord.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this export");
    }

    success(res, exportRecord);
  } catch (error) {
    next(error);
  }
}
