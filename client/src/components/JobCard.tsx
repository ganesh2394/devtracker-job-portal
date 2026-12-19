import {
  MapPin,
  BriefcaseBusiness,
  CalendarDays,
  Pencil,
  Trash2,
  ExternalLink,
  Building2,
} from "lucide-react";
import type { IJob } from "../types/job.types";

interface JobCardProps {
  job: IJob;
  onEdit: (job: IJob) => void;
  onDelete: (job: IJob) => void;
}

const JobCard = ({ job, onEdit, onDelete }: JobCardProps) => {
  const statusColors: Record<string, string> = {
    Wishlist: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    Applied: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Interviewing: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Assessment: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    Offer: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Rejected: "bg-red-500/10 text-red-400 border-red-500/20",
    Withdrawn: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  };

  const formatSalary = () => {
    if (!job.salary) return "Not specified";

    const { min, max, currency, period } = job.salary;

    if (min !== undefined && max !== undefined) {
      return `${currency} ${min.toLocaleString()} - ${max.toLocaleString()} / ${period}`;
    }

    if (min !== undefined) {
      return `${currency} ${min.toLocaleString()}+ / ${period}`;
    }

    if (max !== undefined) {
      return `Up to ${currency} ${max.toLocaleString()} / ${period}`;
    }

    return "Not specified";
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-700">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
            <Building2 className="h-6 w-6 text-blue-400" />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              {job.position}
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              {job.company}
            </p>
          </div>
        </div>

        <span
          className={`rounded-full border px-3 py-1 text-xs font-medium ${
            statusColors[job.status] || statusColors.Wishlist
          }`}
        >
          {job.status}
        </span>
      </div>

      {/* Job Details */}
      <div className="mt-5 space-y-3">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <MapPin size={16} />
          <span>{job.location}</span>
          <span className="text-slate-600">•</span>
          <span>{job.workMode}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-400">
          <BriefcaseBusiness size={16} />
          <span>{job.employmentType}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-400">
          <CalendarDays size={16} />
          <span>
            {job.appliedDate
              ? new Date(job.appliedDate).toLocaleDateString()
              : "Date not specified"}
          </span>
        </div>
      </div>

      {/* Salary */}
      <div className="mt-5 rounded-xl bg-slate-950 px-4 py-3">
        <p className="text-xs text-slate-500">Salary</p>
        <p className="mt-1 text-sm font-semibold text-emerald-400">
          {formatSalary()}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
        {job.jobUrl ? (
          <a
            href={job.jobUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-blue-400 transition hover:text-blue-300"
          >
            View Job
            <ExternalLink size={15} />
          </a>
        ) : (
          <span className="text-xs text-slate-500">
            No job link
          </span>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(job)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-500/10 hover:text-blue-400"
            title="Edit Job"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onDelete(job)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
            title="Delete Job"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;