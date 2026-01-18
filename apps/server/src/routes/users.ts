import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import * as usersController from "../controllers/users";

const router = Router();

// All user routes require authentication
router.use(requireAuth);

// GET /api/v1/users/me - Get current user profile
router.get("/me", usersController.getCurrentUser);

// PATCH /api/v1/users/me - Update current user profile
router.patch("/me", usersController.updateCurrentUser);

// DELETE /api/v1/users/me - Delete current user account
router.delete("/me", usersController.deleteCurrentUser);

// GET /api/v1/users/me/credits - Get credit balance
router.get("/me/credits", usersController.getCredits);

export { router as usersRouter };
