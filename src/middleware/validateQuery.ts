import { Request, Response, NextFunction } from "express";

export const validateQuery = (schema: any) => (req: Request, res: Response, next: NextFunction) => {
  const result = schema.safeParse(req.query);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid query parameters",
      errors: result.error.format(),
    });
  }
  next();
};