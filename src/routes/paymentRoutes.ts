import { Router } from "express";
import { initiatePayment } from "../controllers/paymentController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

// Route to initiate a checkout session
router.post("/create-session/:bookingId", protect, initiatePayment);

export default router;
