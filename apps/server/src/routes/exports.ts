import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { CreateExportSchema } from "@morphie/shared";
import * as exportsController from "../controllers/exports";

const router = Router();

// All export routes require authentication
router.use(requireAuth);

// POST /api/v1/exports - Generate export for platform(s)
router.post("/", validateBody(CreateExportSchema), exportsController.create);

// GET /api/v1/exports/:id - Get export status/download URL
router.get("/:id", exportsController.getById);

export { router as exportsRouter };
