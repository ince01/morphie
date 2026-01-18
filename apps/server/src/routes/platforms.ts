import { Router } from "express";
import * as platformsController from "../controllers/platforms";

const router = Router();

// GET /api/v1/platforms - List supported platforms & dimensions
router.get("/", platformsController.list);

// GET /api/v1/platforms/:name - Get platform variants & specs
router.get("/:name", platformsController.getByName);

export { router as platformsRouter };
