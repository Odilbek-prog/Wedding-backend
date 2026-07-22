import express from "express";
import upload from "../middleware/upload.js";
import {
  createInvitation,
  getInvitationBySlug,
} from "../controllers/invitationController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  upload.single("coupleImage"),
  createInvitation,
);
router.get("/:slug", getInvitationBySlug);

export default router;
