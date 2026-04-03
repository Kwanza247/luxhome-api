import { Router } from "express";
import {
  register,
  verifyEmail,
  login,
  setRole,
  completeProfile,
  forgotPassword,
  resetPassword,
  upload,
  getMe,
} from "../controllers/authController";
import { protect } from "../middleware/authMiddleware";
import { onboardingProtect } from "../middleware/onboardingProtect";

const router = Router();
/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: endpoints for user registration, login, and onboarding
 */
/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: johndoe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: johndoe@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: StrongP@ss123
 *     responses:
 *       201:
 *         description: Verification code sent successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Verification code sent
 *               userId: 64f123abc123
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: All fields required
 *       409:
 *         description: Username or email already taken
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Username or email taken
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Server error
 */
router.post("/register", register);
/**
 * @swagger
 * /api/auth/verify-2fa:
 *   post:
 *     summary: Verify a user's email with a code
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - code
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: johndoe@example.com
 *               code:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Email verified successfully, returns onboarding token
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Email verified. Proceed to set role.
 *               onboardingToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *               user:
 *                 id: "64f123abc123"
 *                 email: johndoe@example.com
 *                 isVerified: true
 *       400:
 *         description: Missing fields or invalid/expired code
 *         content:
 *           application/json:
 *             examples:
 *               missingFields:
 *                 value:
 *                   success: false
 *                   message: Email and code required
 *               invalidCode:
 *                 value:
 *                   success: false
 *                   message: Invalid/expired code
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Server error
 */
router.post("/verify-2fa", verifyEmail);
/**
 * @swagger
 * /api/auth/set-role:
 *   post:
 *     summary: Set role for a newly verified user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - role
 *             properties:
 *               role:
 *                 type: string
 *                 description: "Role to assign to the user. Must be either 'renter' or 'host'."
 *                 example: host
 *     responses:
 *       200:
 *         description: Role set successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Role set successfully. Now complete your profile.
 *               user:
 *                 id: "64f123abc123"
 *                 role: host
 *       400:
 *         description: Role already set or invalid role value
 *         content:
 *           application/json:
 *             examples:
 *               roleAlreadySet:
 *                 value:
 *                   success: false
 *                   message: Role already set
 *               invalidRole:
 *                 value:
 *                   success: false
 *                   message: Role must be 'renter' or 'host'
 *       401:
 *         description: Unauthorized or invalid onboarding session
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Invalid onboarding session
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: User not found
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Server error
 */
router.post("/set-role", onboardingProtect, setRole);
/**
 * @swagger
 * /api/auth/complete-profile:
 *   post:
 *     summary: Complete user profile after onboarding
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               displayName:
 *                 type: string
 *                 example: "Ibrahim Adegboye"
 *               businessName:
 *                 type: string
 *                 example: "Esm NOVA"
 *               phone:
 *                 type: string
 *                 example: "+2348012345678"
 *               avatar:
 *                 type: string
 *                 format: binary
 *                 description: Upload profile avatar image
 *     responses:
 *       200:
 *         description: Profile completed successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Profile completed. You are now fully logged in.
 *               accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *               user:
 *                 id: "64f123abc123"
 *                 username: "ibrahim123"
 *                 email: "ibrahim@example.com"
 *                 role: host
 *                 displayName: "Ibrahim Adegboye"
 *                 businessName: "Esm NOVA"
 *                 phone: "+2348012345678"
 *                 avatar: "https://res.cloudinary.com/luxhomes/avatars/abc123.png"
 *       401:
 *         description: Unauthorized or invalid onboarding session
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Invalid onboarding session
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: User not found
 *       500:
 *         description: Server error during profile completion
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Server error during profile completion
 */
router.post(
  "/complete-profile",
  onboardingProtect,
  upload.single("avatar"),
  completeProfile as any,
);
/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login a user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: "ibrahim123"
 *               password:
 *                 type: string
 *                 example: "StrongP@ssw0rd"
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Login successful
 *               accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *               user:
 *                 id: "64f123abc123"
 *                 username: "ibrahim123"
 *                 email: "ibrahim@example.com"
 *                 role: host
 *                 displayName: "Ibrahim Adegboye"
 *                 businessName: "Esm NOVA"
 *                 phone: "+2348012345678"
 *                 avatar: "https://res.cloudinary.com/luxhomes/avatars/abc123.png"
 *       400:
 *         description: Missing username or password
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Username and password required
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Invalid credentials
 *       403:
 *         description: Email not verified or onboarding incomplete
 *         content:
 *           application/json:
 *             examples:
 *               emailNotVerified:
 *                 summary: Email not verified
 *                 value:
 *                   success: false
 *                   message: Email not verified
 *               onboardingIncomplete:
 *                 summary: Onboarding incomplete
 *                 value:
 *                   success: false
 *                   message: Please complete onboarding first
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Server error
 */
router.post("/login", login);
/**
 * @swagger
 * /api/auth/forgot-password:
 *   post:
 *     summary: Request a password reset link
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "ibrahim@example.com"
 *     responses:
 *       200:
 *         description: Reset link sent if email exists
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: "If the email exists, a reset link has been sent."
 *       400:
 *         description: Email is required
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: "Email is required"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: "Server error"
 */
router.post("/forgot-password", forgotPassword);
/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: Reset user password using a valid token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *                 example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *               newPassword:
 *                 type: string
 *                 example: "MyNewSecurePassword123!"
 *     responses:
 *       200:
 *         description: Password reset successful
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: "Password has been reset successfully. Please log in."
 *       400:
 *         description: Invalid request (missing fields or invalid/expired token)
 *         content:
 *           application/json:
 *             examples:
 *               missingFields:
 *                 value:
 *                   success: false
 *                   message: "Token and new password are required"
 *               invalidToken:
 *                 value:
 *                   success: false
 *                   message: "Invalid or expired reset token"
 *       500:
 *         description: Server error during password reset
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: "Server error during password reset"
 */
router.post("/reset-password", resetPassword);

router.get("/me", protect, getMe as any);

export default router;
