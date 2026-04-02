import { Router } from "express";
import {
  getAllPropertiesAdmin,
  getPropertyByIdAdmin,
  updatePropertyStatus,
  deletePropertyAdmin,
  getPropertyStats,
} from "../controllers/adminPropertyController";
import { protect, adminOnly } from "../middleware/authMiddleware";

const router = Router();

router.use(protect);
router.use(adminOnly as any);

router.get("/", getAllPropertiesAdmin as any);
router.get("/stats", getPropertyStats as any);
router.get("/:id", getPropertyByIdAdmin as any);

router.patch("/:id/status", updatePropertyStatus as any);
router.delete("/:id", deletePropertyAdmin as any);

export default router;
