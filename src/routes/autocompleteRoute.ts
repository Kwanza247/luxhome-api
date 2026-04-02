import express from "express";
import { autocompleteController } from "../controllers/autocompleteController";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Autocomplete
 *   description: Search suggestions endpoints
 */

/**
 * @swagger
 * /api/autocomplete:
 *   get:
 *     summary: Get autocomplete suggestions
 *     tags: [Autocomplete]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Suggestions list
 */
router.get("/autocomplete", autocompleteController);

export default router;
