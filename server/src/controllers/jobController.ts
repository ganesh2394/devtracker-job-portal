import { Request, Response } from "express";
import mongoose from "mongoose";
import { Job } from "../models/Job";
import { CreateJobInput, UpdateJobInput } from "../validators/jobValidator";

// @desc    Create a new job application
// @route   POST /api/jobs
// @access  Private
export const createJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const jobData = req.body as CreateJobInput;

    const job = await Job.create({
      ...jobData,
      userId,
    });

    res.status(201).json({
      success: true,
      message: "Job application created successfully",
      job,
    });
  } catch (error) {
    console.error("Create Job Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create job application",
    });
  }
};

// @desc    Get all job applications for logged-in user (with filters)
// @route   GET /api/jobs
// @access  Private
export const getAllJobs = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.userId;
    if (!userId) {
      res
        .status(401)
        .json({ success: false, message: "Authentication required" });
      return;
    }

    const { status, workMode, employmentType, search } = req.query;
    const query: Record<string, unknown> = { userId };

    if (status && status !== "All") query.status = status;
    if (workMode && workMode !== "All") query.workMode = workMode;
    if (employmentType && employmentType !== "All")
      query.employmentType = employmentType;

    if (search && typeof search === "string" && search.trim() !== "") {
      query.$or = [
        { company: { $regex: search.trim(), $options: "i" } },
        { position: { $regex: search.trim(), $options: "i" } },
        { location: { $regex: search.trim(), $options: "i" } },
      ];
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("Get All Jobs Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch job applications",
    });
  }
};

// @desc    Get a single job application
// @route   GET /api/jobs/:id
// @access  Private
export const getJobById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid Job ID",
      });
      return;
    }

    const job = await Job.findOne({ _id: id, userId });

    if (!job) {
      res.status(404).json({
        success: false,
        message: "Job application not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Job application fetched successfully",
      job,
    });
  } catch (error) {
    console.error("Get Job Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch job application",
    });
  }
};

// @desc    Update a job application
// @route   PATCH /api/jobs/:id
// @access  Private
export const updateJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    if (!userId) {
      res
        .status(401)
        .json({ success: false, message: "Authentication required" });
      return;
    }

    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: "Invalid Job ID" });
      return;
    }

    const updates = req.body as UpdateJobInput;

    const job = await Job.findOneAndUpdate(
      { _id: id, userId },
      { $set: updates },
      { new: true, runValidators: true },
    );

    if (!job) {
      res
        .status(404)
        .json({ success: false, message: "Job application not found" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Job application updated successfully",
      job,
    });
  } catch (error) {
    console.error("Update Job Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update job application",
    });
  }
};

// @desc    Delete a job application
// @route   DELETE /api/jobs/:id
// @access  Private
export const deleteJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    if (!userId) {
      res
        .status(401)
        .json({ success: false, message: "Authentication required" });
      return;
    }

    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: "Invalid Job ID" });
      return;
    }

    const job = await Job.findOneAndDelete({ _id: id, userId });

    if (!job) {
      res
        .status(404)
        .json({ success: false, message: "Job application not found" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Job application deleted successfully",
    });
  } catch (error) {
    console.error("Delete Job Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete job application",
    });
  }
};

// @desc    Get dashboard status counts for logged-in user
// @route   GET /api/jobs/stats
// @access  Private
export const getJobStats = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const stats = await Job.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const statusCounts: Record<string, number> = {
      Wishlist: 0,
      Applied: 0,
      Interviewing: 0,
      Assessment: 0,
      Offer: 0,
      Rejected: 0,
      Withdrawn: 0,
    };

    let total = 0;

    stats.forEach((item: { _id: string; count: number }) => {
      statusCounts[item._id] = item.count;
      total += item.count;
    });

    res.status(200).json({
      success: true,
      total,
      stats: statusCounts,
    });
  } catch (error) {
    console.error("Get Job Stats Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch job stats",
    });
  }
};
