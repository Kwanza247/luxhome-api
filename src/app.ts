import express, { Request, Response } from "express";
import testRoute from "./routes/testRoute";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";

const app = express();

app.use(express.json());
app.use("/api/v1", testRoute);
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

export default app;
