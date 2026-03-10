import { Router } from "express";
import { protect } from "../middleware/authMiddleware";
import { upload } from "../controllers/authController";
import { getMe, updateMe } from "../controllers/userController";

const router = Router();

router.get("/me", protect, getMe as any);
router.patch("/me", protect, upload.single("avatar"), updateMe as any);

export default router;
