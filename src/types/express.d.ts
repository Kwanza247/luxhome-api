import { JwtPayload } from "jsonwebtoken";

interface AuthenticatedUser {
  id: string;
  role: "renter" | "host" | "admin" | null;
  type?: "onboarding" | "access";
}

declare module "express-serve-static-core" {
  interface Request {
    user?: AuthenticatedUser;
  }
}
