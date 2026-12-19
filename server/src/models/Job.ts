
import mongoose, { Document, Schema } from "mongoose";

export type JobStatus =
  | "Wishlist"
  | "Applied"
  | "Interviewing"
  | "Assessment"
  | "Offer"
  | "Rejected"
  | "Withdrawn";

export type EmploymentType =
  | "Full-Time"
  | "Part-Time"
  | "Internship"
  | "Contract"
  | "Freelance";

export type WorkMode = "On-site" | "Remote" | "Hybrid";

export type SalaryPeriod = "Hourly" | "Monthly" | "Yearly";

export type JobSource =
  | "LinkedIn"
  | "Naukri"
  | "Indeed"
  | "Company Website"
  | "Referral"
  | "Other";

export interface IJob extends Document {
  userId: mongoose.Types.ObjectId;

  company: string;
  companyWebsite?: string;
  position: string;

  status: JobStatus;
  employmentType: EmploymentType;
  workMode: WorkMode;

  location: string;

  salary?: {
    min?: number;
    max?: number;
    currency: string;
    period: SalaryPeriod;
  };

  jobUrl?: string;
  source?: JobSource;

  appliedDate?: Date;
  deadline?: Date;

  contactPerson?: {
    name?: string;
    email?: string;
    phone?: string;
  };

  notes?: string;
}

const jobSchema = new Schema<IJob>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },

    companyWebsite: {
      type: String,
      trim: true,
    },

    position: {
      type: String,
      required: [true, "Job position is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: [
        "Wishlist",
        "Applied",
        "Interviewing",
        "Assessment",
        "Offer",
        "Rejected",
        "Withdrawn",
      ],
      default: "Applied",
    },

    employmentType: {
      type: String,
      enum: ["Full-Time", "Part-Time", "Internship", "Contract", "Freelance"],
      default: "Full-Time",
    },

    workMode: {
      type: String,
      enum: ["On-site", "Remote", "Hybrid"],
      default: "On-site",
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },

    salary: {
      min: {
        type: Number,
        min: 0,
      },
      max: {
        type: Number,
        min: 0,
      },
      currency: {
        type: String,
        default: "INR",
        uppercase: true,
        trim: true,
      },
      period: {
        type: String,
        enum: ["Hourly", "Monthly", "Yearly"],
        default: "Yearly",
      },
    },

    jobUrl: {
      type: String,
      trim: true,
    },

    source: {
      type: String,
      enum: [
        "LinkedIn",
        "Naukri",
        "Indeed",
        "Company Website",
        "Referral",
        "Other",
      ],
    },

    appliedDate: {
      type: Date,
      default: Date.now,
    },

    deadline: {
      type: Date,
    },

    contactPerson: {
      name: { type: String, trim: true },
      email: { type: String, trim: true, lowercase: true },
      phone: { type: String, trim: true },
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [2000, "Notes cannot exceed 2000 characters"],
    },
  },
  { timestamps: true },
);

jobSchema.index({ userId: 1, createdAt: -1 });

export const Job = mongoose.model<IJob>("Job", jobSchema);
