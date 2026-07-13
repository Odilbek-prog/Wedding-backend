import express from "express";
import {
  createInvitation,
  getInvitationBySlug,
} from "../controllers/invitationController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.post("/", authMiddleware, createInvitation);
router.get("/:slug", getInvitationBySlug);

export default router;
