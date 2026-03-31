import express from "express";
import { autocompleteController } from "../controllers/autocompleteController";

const router = express.Router();

router.get("/autocomplete", autocompleteController);

export default router;
