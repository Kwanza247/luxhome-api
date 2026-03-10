import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;

if (!JWT_SECRET) throw new Error("JWT_SECRET is required");

export const onboardingProtect = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "No token provided – use Bearer <onboarding token>",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No token provided – use Bearer <onboarding token>",
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as unknown as {
      id: string;
      type: "onboarding";
    };

    if (decoded.type !== "onboarding") {
      return res.status(403).json({
        success: false,
        message: "Wrong token type – this endpoint requires onboarding token",
      });
    }

    req.user = { id: decoded.id, type: decoded.type, role: null };

    next();
  } catch (err: any) {
    const msg =
      err.name === "TokenExpiredError"
        ? "Onboarding token expired"
        : "Invalid onboarding token";

    return res.status(401).json({ success: false, message: msg });
  }
};
