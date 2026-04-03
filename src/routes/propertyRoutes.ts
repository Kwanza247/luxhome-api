import { Router } from "express";
import {
  createProperty,
  updateProperty,
  getMyProperties,
  getAllProperties,
  deleteProperty,
  getPropertyById,
} from "../controllers/propertyController";
import { protect } from "../middleware/authMiddleware";
import { uploadImages } from "../middleware/upload";

const router = Router();
/**
 * @swagger
 * tags:
 *   name: Properties
 *   description: Property management endpoints
 */


/**
 * @swagger
 * /api/properties/all-properties:
 *   get:
 *     summary: Get all properties
 *     tags: [Properties]
 *     responses:
 *       200:
 *         description: List of properties
 */
router.get("/all-properties", getAllProperties);

/**
 * @swagger
 * /api/properties/my-listings:
 *   get:
 *     summary: Get properties of the logged-in user
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user's properties
 */
router.get("/my-listings", protect, getMyProperties);

/**
 * @swagger
 * /api/properties/{id}:
 *   get:
 *     summary: Get a single property by ID
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Property details
 */
router.get("/:id", getPropertyById);

/**
 * @swagger
 * /api/properties/:
 *   post:
 *     summary: Create a new property listing (Host only)
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     description: |
 *       Creates a property listing.
 *       - Only users with role "host" can create listings
 *       - At least one image is required
 *       - Max 5 features allowed
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - location
 *               - price
 *               - images
 *             properties:
 *               title:
 *                 type: string
 *                 example: Luxury 3 Bedroom Apartment
 *               description:
 *                 type: string
 *                 example: A beautiful apartment in Lekki with modern facilities
 *               location:
 *                 type: string
 *                 example: Lekki, Lagos
 *               bedrooms:
 *                 type: number
 *                 example: 3
 *               bathrooms:
 *                 type: number
 *                 example: 2
 *               maxGuests:
 *                 type: number
 *                 example: 5
 *               squareFeet:
 *                 type: number
 *                 example: 1200
 *               price:
 *                 type: number
 *                 example: 500000
 *               features:
 *                 type: string
 *                 example: wifi,pool,parking
 *                 description: Comma-separated or JSON string (max 5)
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Upload property images
 *     responses:
 *       201:
 *         description: Property created successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Property created successfully
 *               property:
 *                 id: 64f123abc123
 *                 title: Luxury 3 Bedroom Apartment
 *                 location: Lekki, Lagos
 *                 price: 500000
 *                 features: ["wifi", "pool", "parking"]
 *                 status: pending
 *       400:
 *         description: Validation error or missing fields
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Only hosts can create listings
 *       500:
 *         description: Server error or image upload failure
 */
router.post("/", protect, uploadImages, createProperty);

/**
 * @swagger
 * /api/properties/{id}:
 *   put:
 *     summary: Update a property listing
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Property ID to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Luxury 3 Bedroom Apartment
 *               description:
 *                 type: string
 *                 example: Newly renovated apartment in Lekki
 *               location:
 *                 type: string
 *                 example: Lekki, Lagos
 *               bedrooms:
 *                 type: number
 *                 example: 3
 *               bathrooms:
 *                 type: number
 *                 example: 2
 *               maxGuests:
 *                 type: number
 *                 example: 5
 *               squareFeet:
 *                 type: number
 *                 example: 1200
 *               price:
 *                 type: number
 *                 example: 500000
 *               features:
 *                 type: string
 *                 example: wifi,pool,parking
 *                 description: Comma-separated or JSON string (max 5 features)
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Upload new images to add to the property
 *     responses:
 *       200:
 *         description: Property updated successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Property updated successfully
 *               property:
 *                 id: 64f123abc123
 *                 title: Luxury 3 Bedroom Apartment
 *                 description: Newly renovated apartment in Lekki
 *                 location: Lekki, Lagos
 *                 bedrooms: 3
 *                 bathrooms: 2
 *                 maxGuests: 5
 *                 squareFeet: 1200
 *                 price: 500000
 *                 features: [ "wifi", "pool", "parking" ]
 *                 images: [ "https://res.cloudinary.com/.../image1.jpg" ]
 *                 status: pending
 *       400:
 *         description: Validation error (e.g., max 5 features exceeded)
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Maximum 5 features allowed
 *       401:
 *         description: Unauthorized (JWT missing or invalid)
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Unauthorized
 *       403:
 *         description: Forbidden (editing someone else’s property)
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: You can only edit your own listings
 *       404:
 *         description: Property not found
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Property not found
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Internal server error
 */
router.put("/:id", protect, uploadImages, updateProperty);

/**
 * @swagger
 * /api/properties/{id}:
 *   delete:
 *     summary: Delete a property listing
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Property ID to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Property deleted successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Property deleted successfully
 *       400:
 *         description: Invalid property ID
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Invalid property ID
 *       401:
 *         description: Unauthorized (JWT missing or invalid)
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Unauthorized
 *       403:
 *         description: Forbidden (deleting someone else's property)
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: You can only delete your own listings
 *       404:
 *         description: Property not found
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Property not found
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Internal server error
 */
router.delete("/:id", protect, deleteProperty);

export default router;
