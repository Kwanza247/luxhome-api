import { Router } from "express";
import {
  register,
  verifyEmail,
  login,
  setRole,
  completeProfile,
  forgotPassword,
  resetPassword,
  upload,
  getMe,
} from "../controllers/authController";
import { protect } from "../middleware/authMiddleware";
import { onboardingProtect } from "../middleware/onboardingProtect";

const router = Router();

router.post("/register", register);
router.post("/verify-2fa", verifyEmail);

router.post("/set-role", onboardingProtect, setRole);
router.post(
  "/complete-profile",
  onboardingProtect,
  upload.single("avatar"),
  completeProfile as any,
);

router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

router.get("/me", protect, getMe as any);

export default router;
