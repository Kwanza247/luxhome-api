import express, { Request, Response } from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import propertyRoutes from "./routes/propertyRoutes";
import searchRoutes from "./routes/searchRoute";
import bookingRoutes from "./routes/bookingRoutes";
import paymentRoutes from "./routes/paymentRoutes";
import { handleWebhook } from "./controllers/paymentController";
import autocompleteRoutes from "./routes/autocompleteRoute";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger"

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

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
//dont reorder these routes,static routes should be above dynamic ones

// admin routes starts here
app.use("/admin/users", adminUserRoutes);
app.use("/admin/properties", adminPropertyRoutes);

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/bookings", bookingRoutes);
app.use("/payments", paymentRoutes);
app.use("/api", searchRoutes);
app.use("/api", autocompleteRoutes);

app.use("/api/properties", propertyRoutes);


app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;