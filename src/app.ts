import express, { Request, Response } from "express";
import testRoute from "./routes/testRoute";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import propertyRoutes from "./routes/propertyRoutes";
import searchRoutes from "./routes/searchRoute";

const app = express();

app.use(express.json());
app.use("/api/v1", testRoute);
app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/properties", propertyRoutes);
app.use("/api", searchRoutes);

export default app;