import type { Request, Response, NextFunction } from "express";
import { db, eq, and } from "../db";
import { collections, creationCollections, creations } from "../db/schema";
import type {
  CreateCollectionInput,
  UpdateCollectionInput,
  AddToCollectionInput,
} from "@morphie/shared";
import { success, created, noContent } from "../lib/response";
import { NotFoundError, ForbiddenError } from "../lib/errors";

export async function list(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const results = await db.query.collections.findMany({
      where: eq(collections.userId, req.user!.id),
      orderBy: (collections, { desc }) => [desc(collections.createdAt)],
    });

    success(res, results);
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
    const input = req.body as CreateCollectionInput;

    const [collection] = await db
      .insert(collections)
      .values({
        userId: req.user!.id,
        name: input.name,
      })
      .returning();

    created(res, collection);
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

    const collection = await db.query.collections.findFirst({
      where: eq(collections.id, id),
      with: {
        creationCollections: {
          with: {
            creation: true,
          },
        },
      },
    });

    if (!collection) {
      throw new NotFoundError("Collection not found");
    }

    if (collection.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this collection");
    }

    // Transform to include creations directly
    const result = {
      ...collection,
      creations: collection.creationCollections.map((cc) => cc.creation),
      creationCollections: undefined,
    };

    success(res, result);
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
    const input = req.body as UpdateCollectionInput;

    // Check ownership
    const existing = await db.query.collections.findFirst({
      where: eq(collections.id, id),
      columns: { userId: true },
    });

    if (!existing) {
      throw new NotFoundError("Collection not found");
    }

    if (existing.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this collection");
    }

    const [updated] = await db
      .update(collections)
      .set({
        name: input.name,
        updatedAt: new Date(),
      })
      .where(eq(collections.id, id))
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
    const existing = await db.query.collections.findFirst({
      where: eq(collections.id, id),
      columns: { userId: true },
    });

    if (!existing) {
      throw new NotFoundError("Collection not found");
    }

    if (existing.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this collection");
    }

    await db.delete(collections).where(eq(collections.id, id));
    noContent(res);
  } catch (error) {
    next(error);
  }
}

export async function addCreations(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = req.params.id as string;
    const input = req.body as AddToCollectionInput;

    // Check collection ownership
    const collection = await db.query.collections.findFirst({
      where: eq(collections.id, id),
      columns: { userId: true },
    });

    if (!collection) {
      throw new NotFoundError("Collection not found");
    }

    if (collection.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this collection");
    }

    // Verify all creations belong to the user
    const userCreations = await db.query.creations.findMany({
      where: eq(creations.userId, req.user!.id),
      columns: { id: true },
    });

    const validIds = new Set(userCreations.map((c) => c.id));
    const creationIds = input.creationIds.filter((cid) => validIds.has(cid));

    if (creationIds.length === 0) {
      success(res, { added: 0 });
      return;
    }

    // Insert associations (ignore duplicates)
    await db
      .insert(creationCollections)
      .values(
        creationIds.map((creationId) => ({
          creationId,
          collectionId: id,
        }))
      )
      .onConflictDoNothing();

    success(res, { added: creationIds.length });
  } catch (error) {
    next(error);
  }
}

export async function removeCreation(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = req.params.id as string;
    const creationId = req.params.creationId as string;

    // Check collection ownership
    const collection = await db.query.collections.findFirst({
      where: eq(collections.id, id),
      columns: { userId: true },
    });

    if (!collection) {
      throw new NotFoundError("Collection not found");
    }

    if (collection.userId !== req.user!.id) {
      throw new ForbiddenError("You do not have access to this collection");
    }

    await db
      .delete(creationCollections)
      .where(
        and(
          eq(creationCollections.collectionId, id),
          eq(creationCollections.creationId, creationId)
        )
      );

    noContent(res);
  } catch (error) {
    next(error);
  }
}
