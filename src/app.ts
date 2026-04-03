import express, { Request, Response } from "express";
import cors from "cors";
import testRoute from "./routes/testRoute";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import propertyRoutes from "./routes/propertyRoutes";
import searchRoutes from "./routes/searchRoute";
import bookingRoutes from "./routes/bookingRoutes";
import paymentRoutes from "./routes/paymentRoutes";
import { handleWebhook } from "./controllers/paymentController";
import autocompleteRoutes from "./routes/autocompleteRoute";
import adminUserRoutes from "./routes/adminUserRoutes";
import adminPropertyRoutes from "./routes/adminPropertyRoutes";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "https://luxhome-client.vercel.app",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "x-requested-with",
      "Accept",
      "Origin",
    ],
  }),
);

app.post(
  "/payments/webhook",
  express.raw({ type: "application/json" }),
  handleWebhook as any,
);

app.use(express.json());
app.use("/api/v1", testRoute);

// admin routes starts here
app.use("/admin/users", adminUserRoutes);
app.use("/admin/properties", adminPropertyRoutes);

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/properties", propertyRoutes);
app.use("/bookings", bookingRoutes);
app.use("/payments", paymentRoutes);
app.use("/api", searchRoutes);
app.use("/api", autocompleteRoutes);

export default app;
