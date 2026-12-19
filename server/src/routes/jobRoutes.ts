import { Router, Request, Response, NextFunction } from "express";
import { ZodType } from "zod";

import authMiddleware from "../middleware/authMiddleware";

import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
} from "../controllers/jobController";

import { createJobSchema, updateJobSchema } from "../validators/jobValidator";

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

// All routes below require authentication
router.use(authMiddleware);

// Create Job
router.post("/", validate(createJobSchema), createJob);

// Get All Jobs
router.get("/", getAllJobs);

// Get Single Job
router.get("/:id", getJobById);

// Update Job
router.patch("/:id", validate(updateJobSchema), updateJob);

// Delete Job
router.delete("/:id", deleteJob);

export default router;
