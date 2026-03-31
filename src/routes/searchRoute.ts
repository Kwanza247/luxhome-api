import express from "express";
import { searchController } from "../controllers/searchController";
import { validateQuery } from "../middleware/validateQuery";
import { searchSchema } from "../validators/searchValidator";

const router = express.Router();

router.get("/properties/search", validateQuery(searchSchema), searchController);

export default router;
