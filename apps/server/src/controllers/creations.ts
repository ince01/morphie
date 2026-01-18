import type { Request, Response, NextFunction } from "express";
import { db, eq, and, desc, asc, like, inArray } from "../db";
import { creations, users } from "../db/schema";
import type { CreateCreationInput, CreationsQueryInput } from "@morphie/shared";
import { success, created, noContent, paginated } from "../lib/response";
import {
  NotFoundError,
  ForbiddenError,
  InsufficientCreditsError,
} from "../lib/errors";
import { generateImage } from "../services/replicate";

export async function list(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const query = req.query as unknown as CreationsQueryInput;
    const { type, style, sort, order, search, limit, cursor } = query;

    const conditions = [eq(creations.userId, req.user!.id)];

    if (type?.length) {
      conditions.push(inArray(creations.type, type));
    }

    if (style?.length) {
      conditions.push(inArray(creations.style, style));
    }

    if (search) {
      conditions.push(like(creations.prompt, `%${search}%`));
    }

    if (cursor) {
      conditions.push(
        order === "desc"
          ? like(creations.createdAt, cursor) // This should be lt/gt based on cursor
          : like(creations.createdAt, cursor)
      );
    }

    const results = await db.query.creations.findMany({
      where: and(...conditions),
      orderBy: order === "desc" ? desc(creations[sort]) : asc(creations[sort]),
      limit: limit + 1, // Fetch one extra to check if there are more
    });

    const hasMore = results.length > limit;
    const data = hasMore ? results.slice(0, -1) : results;
    const nextCursor = hasMore ? data[data.length - 1]?.id : undefined;

    paginated(res, data, {
      limit,
      cursor,
      nextCursor,
      hasMore,
    });
  } catch (error) {
    next(error);
  }
}

export async function create(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = req.body as CreateCreationInput;

    // Check user credits
    const user = await db.query.users.findFirst({
      where: eq(users.id, req.user!.id),
      columns: { credits: true },
    });

    if (!user || user.credits < 1) {
      throw new InsufficientCreditsError();
    }

    // Generate image using Replicate
    const { outputUrl, thumbnailUrl } = await generateImage(input);

    // Create creation record
    const [creation] = await db
      .insert(creations)
      .values({
        userId: req.user!.id,
        type: input.type,
        prompt: input.prompt,
        style: input.style,
        sourceImage: input.sourceImage,
        outputUrl,
        thumbnailUrl,
        metadata: input.options,
      })
      .returning();

    // Deduct credit
    await db
      .update(users)
      .set({ credits: user.credits - 1 })
      .where(eq(users.id, req.user!.id));

    created(res, creation);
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

    const creation = await db.query.creations.findFirst({
      where: eq(creations.id, id),
    });

    if (!creation) {
      throw new NotFoundError("Creation not found");
    }

    if (creation.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this creation");
    }

    success(res, creation);
  } catch (error) {
    next(error);
  }
}

export async function update(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = req.params.id as string;
    const { metadata } = req.body;

    // Check ownership
    const existing = await db.query.creations.findFirst({
      where: eq(creations.id, id),
      columns: { userId: true },
    });

    if (!existing) {
      throw new NotFoundError("Creation not found");
    }

    if (existing.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this creation");
    }

    const [updated] = await db
      .update(creations)
      .set({ metadata })
      .where(eq(creations.id, id))
      .returning();

    success(res, updated);
  } catch (error) {
    next(error);
  }
}

export async function remove(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = req.params.id as string;

    // Check ownership
    const existing = await db.query.creations.findFirst({
      where: eq(creations.id, id),
      columns: { userId: true },
    });

    if (!existing) {
      throw new NotFoundError("Creation not found");
    }

    if (existing.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this creation");
    }

    await db.delete(creations).where(eq(creations.id, id));
    noContent(res);
  } catch (error) {
    next(error);
  }
}

export async function bulkRemove(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const ids = (req.query.ids as string)?.split(",").filter(Boolean);

    if (!ids?.length) {
      noContent(res);
      return;
    }

    // Only delete creations owned by the user
    await db
      .delete(creations)
      .where(
        and(inArray(creations.id, ids), eq(creations.userId, req.user!.id))
      );

    noContent(res);
  } catch (error) {
    next(error);
  }
}
