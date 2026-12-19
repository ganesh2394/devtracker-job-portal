import { z } from "zod";

const salarySchema = z
  .object({
    min: z.number().min(0, "Minimum salary cannot be negative").optional(),
    max: z.number().min(0, "Maximum salary cannot be negative").optional(),
    currency: z.string().trim().length(3).default("INR"),
    period: z.enum(["Hourly", "Monthly", "Yearly"]).default("Yearly"),
  })
  .refine(
    (salary) =>
      salary.min === undefined ||
      salary.max === undefined ||
      salary.max >= salary.min,
    {
      message: "Maximum salary must be greater than or equal to minimum salary",
      path: ["max"],
    },
  );

export const createJobSchema = z.object({
  company: z.string().trim().min(2).max(100),
  companyWebsite: z.string().trim().url().optional().or(z.literal("")),
  position: z.string().trim().min(2).max(100),

  status: z
    .enum([
      "Wishlist",
      "Applied",
      "Interviewing",
      "Assessment",
      "Offer",
      "Rejected",
      "Withdrawn",
    ])
    .default("Applied"),

  employmentType: z
    .enum(["Full-Time", "Part-Time", "Internship", "Contract", "Freelance"])
    .default("Full-Time"),

  workMode: z.enum(["On-site", "Remote", "Hybrid"]).default("On-site"),

  location: z.string().trim().min(2).max(100),

  salary: salarySchema.optional(),

  jobUrl: z.string().trim().url().optional().or(z.literal("")),

  source: z
    .enum([
      "LinkedIn",
      "Naukri",
      "Indeed",
      "Company Website",
      "Referral",
      "Other",
    ])
    .optional(),

  appliedDate: z.coerce.date().optional(),
  deadline: z.coerce.date().optional(),

  contactPerson: z
    .object({
      name: z.string().trim().optional(),
      email: z.string().trim().email().optional().or(z.literal("")),
      phone: z.string().trim().optional(),
    })
    .optional(),

  notes: z.string().trim().max(2000).optional(),
});

export const updateJobSchema = createJobSchema.partial();

export type CreateJobInput = z.infer<typeof createJobSchema>;
export type UpdateJobInput = z.infer<typeof updateJobSchema>;
