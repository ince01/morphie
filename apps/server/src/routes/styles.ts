import { Router } from "express";
import * as stylesController from "../controllers/styles";

const router = Router();

// GET /api/v1/styles - List available styles
router.get("/", stylesController.list);

// GET /api/v1/styles/:id - Get style details & examples
router.get("/:id", stylesController.getById);

export { router as stylesRouter };
