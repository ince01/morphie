import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import {
  CreateCollectionSchema,
  UpdateCollectionSchema,
  AddToCollectionSchema,
} from "@morphie/shared";
import * as collectionsController from "../controllers/collections";

const router = Router();

// All collection routes require authentication
router.use(requireAuth);

// GET /api/v1/collections - List user's collections
router.get("/", collectionsController.list);

// POST /api/v1/collections - Create collection
router.post(
  "/",
  validateBody(CreateCollectionSchema),
  collectionsController.create
);

// GET /api/v1/collections/:id - Get collection with creations
router.get("/:id", collectionsController.getById);

// PATCH /api/v1/collections/:id - Update collection name
router.patch(
  "/:id",
  validateBody(UpdateCollectionSchema),
  collectionsController.update
);

// DELETE /api/v1/collections/:id - Delete collection
router.delete("/:id", collectionsController.remove);

// POST /api/v1/collections/:id/creations - Add creations to collection
router.post(
  "/:id/creations",
  validateBody(AddToCollectionSchema),
  collectionsController.addCreations
);

// DELETE /api/v1/collections/:id/creations/:creationId - Remove from collection
router.delete(
  "/:id/creations/:creationId",
  collectionsController.removeCreation
);

export { router as collectionsRouter };
