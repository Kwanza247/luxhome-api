import express, {Request, Response} from "express";
import testRoute from "./routes/testRoute";
const app = express();


app.use(express.json());
app.use("/api/v1", testRoute);


export default app;