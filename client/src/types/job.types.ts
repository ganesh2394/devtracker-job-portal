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

export interface ISalary {
  min?: number;
  max?: number;
  currency: string;
  period: SalaryPeriod;
}

export interface IContactPerson {
  name?: string;
  email?: string;
  phone?: string;
}

export interface IJob {
  _id: string;
  userId: string;
  company: string;
  companyWebsite?: string;
  position: string;
  status: JobStatus;
  employmentType: EmploymentType;
  workMode: WorkMode;
  location: string;
  salary?: ISalary;
  jobUrl?: string;
  source?: JobSource;
  appliedDate?: string;
  deadline?: string;
  contactPerson?: IContactPerson;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: IUser;
}

export interface JobStatsResponse {
  success: boolean;
  total: number;
  stats: Record<JobStatus, number>;
}
