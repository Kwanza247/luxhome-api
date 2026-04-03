import express from "express";
import { searchController } from "../controllers/searchController";
import { validateQuery } from "../middleware/validateQuery";
import { searchSchema } from "../validators/searchValidator";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Search
 *   description: Search and filtering endpoints
 */

/**
 * @swagger
 * /api/properties/search:
 *   get:
 *     summary: Search properties with filters
 *     tags: [Search]
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema: { type: string }
 *       - in: query
 *         name: location
 *         schema: { type: string }
 *       - in: query
 *         name: minPrice
 *         schema: { type: number }
 *       - in: query
 *         name: maxPrice
 *         schema: { type: number }
 *     responses:
 *       200:
 *         description: Filtered results
 */
router.get("/properties/search", validateQuery(searchSchema), searchController);

export default router;
