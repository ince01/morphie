import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { validateBody, validateQuery } from "../middleware/validate";
import { generationLimiter } from "../middleware/rate-limit";
import { CreateCreationSchema, CreationsQuerySchema } from "@morphie/shared";
import * as creationsController from "../controllers/creations";

const router = Router();

// All creation routes require authentication
router.use(requireAuth);

// GET /api/v1/creations - List user's creations
router.get("/", validateQuery(CreationsQuerySchema), creationsController.list);

// POST /api/v1/creations - Create new generation
router.post(
  "/",
  generationLimiter,
  validateBody(CreateCreationSchema),
  creationsController.create
);

// GET /api/v1/creations/:id - Get single creation
router.get("/:id", creationsController.getById);

// PATCH /api/v1/creations/:id - Update creation metadata
router.patch("/:id", creationsController.update);

// DELETE /api/v1/creations/:id - Delete creation
router.delete("/:id", creationsController.remove);

// DELETE /api/v1/creations - Bulk delete (with ?ids=1,2,3)
router.delete("/", creationsController.bulkRemove);

export { router as creationsRouter };
