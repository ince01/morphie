import { Router } from "express";
import { usersRouter } from "./users";
import { creationsRouter } from "./creations";
import { collectionsRouter } from "./collections";
import { exportsRouter } from "./exports";
import { stylesRouter } from "./styles";
import { platformsRouter } from "./platforms";
import { generalLimiter } from "../middleware/rate-limit";

const router = Router();

// Apply general rate limiting to all routes
router.use(generalLimiter);

// Mount routes
router.use("/users", usersRouter);
router.use("/creations", creationsRouter);
router.use("/collections", collectionsRouter);
router.use("/exports", exportsRouter);
router.use("/styles", stylesRouter);
router.use("/platforms", platformsRouter);

export { router as apiRouter };
