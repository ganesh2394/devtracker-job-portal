import { Router, Request, Response, NextFunction } from "express";
import { ZodError, ZodType } from "zod";

import { registerUser, loginUser, getMe } from "../controllers/authController";
import { registerSchema, loginSchema } from "../validators/authValidator";

import authMiddleware from "../middleware/authMiddleware";
const router = Router();

// Zod validation middleware
const validate = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
      return;
    }

    req.body = result.data;
    next();
  };
};

// Register API
router.post("/register", validate(registerSchema), registerUser);

// Login API
router.post("/login", validate(loginSchema), loginUser);

// Get authenticated user profile
router.get("/me", authMiddleware, getMe);

export default router;
