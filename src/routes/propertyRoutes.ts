import { Router } from "express";
import {
  createProperty,
  updateProperty,
  getMyProperties,
  getAllProperties,
  deleteProperty,
  getPropertyById,
} from "../controllers/propertyController";
import { protect } from "../middleware/authMiddleware";
import { uploadImages } from "../middleware/upload";

const router = Router();

router.get("/all-properties", getAllProperties);
router.get("/my-listings", protect, getMyProperties);

router.get("/:id", getPropertyById);

router.post("/", protect, uploadImages, createProperty);
router.put("/:id", protect, uploadImages, updateProperty);
router.delete("/:id", protect, deleteProperty);

export default router;
