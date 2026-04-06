import { Router } from "express";
import { initiatePayment } from "../controllers/paymentController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

router.post("/create-session/:bookingId", protect, initiatePayment);

export default router;
