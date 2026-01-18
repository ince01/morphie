import type { Request, Response, NextFunction } from "express";
import { db, eq } from "../db";
import { users } from "../db/schema";
import { success, noContent } from "../lib/response";
import { NotFoundError } from "../lib/errors";

export async function getCurrentUser(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const user = await db.query.users.findFirst({
      where: eq(users.id, req.user!.id),
      columns: {
        id: true,
        name: true,
        email: true,
        image: true,
        credits: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new NotFoundError("User not found");
    }

    success(res, user);
  } catch (error) {
    next(error);
  }
}

export async function updateCurrentUser(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { name, image } = req.body;

    const [updated] = await db
      .update(users)
      .set({
        ...(name && { name }),
        ...(image && { image }),
        updatedAt: new Date(),
      })
      .where(eq(users.id, req.user!.id))
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        image: users.image,
        credits: users.credits,
        createdAt: users.createdAt,
      });

    if (!updated) {
      throw new NotFoundError("User not found");
    }

    success(res, updated);
  } catch (error) {
    next(error);
  }
}

export async function deleteCurrentUser(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    await db.delete(users).where(eq(users.id, req.user!.id));
    noContent(res);
  } catch (error) {
    next(error);
  }
}

export async function getCredits(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const user = await db.query.users.findFirst({
      where: eq(users.id, req.user!.id),
      columns: {
        credits: true,
      },
    });

    if (!user) {
      throw new NotFoundError("User not found");
    }

    success(res, { credits: user.credits });
  } catch (error) {
    next(error);
  }
}
