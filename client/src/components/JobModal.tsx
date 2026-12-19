import { useState, type FormEvent } from "react";
import {
  X,
  Save,
  Loader2,
  Building2,
  BriefcaseBusiness,
  MapPin,
  Globe,
  Link as LinkIcon,
  Layers,
  Wallet,
  CalendarDays,
  UserRound,
  FileText,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock3,
  Info,
} from "lucide-react";

import type {
  IJob,
  JobStatus,
  EmploymentType,
  WorkMode,
  SalaryPeriod,
  JobSource,
} from "../types/job.types";

export interface JobFormData {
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
  appliedDate?: string;
  deadline?: string;
  contactPerson?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  notes?: string;
}

interface JobModalProps {
  job: IJob | null;
  onClose: () => void;
  onSubmit: (data: JobFormData) => Promise<void>;
}

// --------------------------------------------------
// Date helpers
// --------------------------------------------------

const formatDateValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const parseDateValue = (value?: string) => {
  if (!value) return null;

  const [year, month, day] = value.slice(0, 10).split("-").map(Number);

  if (!year || !month || !day) return null;

  const date = new Date(year, month - 1, day);

  return Number.isNaN(date.getTime()) ? null : date;
};

const formatDisplayDate = (value?: string) => {
  const date = parseDateValue(value);

  if (!date) return "Select a date";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

// --------------------------------------------------
// Custom calendar component
// --------------------------------------------------

interface DateFieldProps {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  helperText: string;
}

const DateField = ({ label, value, onChange, helperText }: DateFieldProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedDate = parseDateValue(value);
  const initialDate = selectedDate || new Date();

  const [visibleMonth, setVisibleMonth] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  );

  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const mondayOffset = (firstDay + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = Array.from({ length: 42 }, (_, index) => {
    const day = index - mondayOffset + 1;
    return day > 0 && day <= daysInMonth ? day : null;
  });

  const todayValue = formatDateValue(new Date());

  const changeMonth = (direction: number) => {
    setVisibleMonth(new Date(year, month + direction, 1));
  };

  const selectDate = (day: number) => {
    const selected = new Date(year, month, day);
    onChange(formatDateValue(selected));
    setIsOpen(false);
  };

  const goToToday = () => {
    const today = new Date();
    setVisibleMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    onChange(formatDateValue(today));
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>

      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${
          isOpen
            ? "border-blue-500 bg-slate-800 ring-2 ring-blue-500/15"
            : "border-slate-700 bg-slate-950 hover:border-slate-600"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
            <CalendarDays size={18} />
          </div>

          <div>
            <p
              className={`text-sm font-medium ${value ? "text-white" : "text-slate-500"}`}
            >
              {formatDisplayDate(value)}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">{helperText}</p>
          </div>
        </div>

        <ChevronRight
          size={17}
          className={`text-slate-500 transition ${isOpen ? "rotate-90" : ""}`}
        />
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close calendar"
            className="fixed inset-0 z-20 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute left-0 top-full z-30 mt-2 w-full min-w-[280px] rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl shadow-black/40 sm:w-[320px]">
            {/* Calendar header */}
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-base font-semibold text-white">
                  {visibleMonth.toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <p className="mt-1 text-xs text-slate-500">Choose your date</p>
              </div>

              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  aria-label="Previous month"
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  aria-label="Next month"
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Week days */}
            <div className="mb-2 grid grid-cols-7 text-center">
              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
                <span
                  key={day}
                  className="py-2 text-xs font-medium text-slate-500"
                >
                  {day}
                </span>
              ))}
            </div>

            {/* Calendar dates */}
            <div className="grid grid-cols-7 gap-y-1">
              {calendarDays.map((day, index) => {
                if (!day) {
                  return <div key={`empty-${index}`} />;
                }

                const dateValue = formatDateValue(new Date(year, month, day));
                const isSelected = dateValue === value;
                const isToday = dateValue === todayValue;

                return (
                  <button
                    key={dateValue}
                    type="button"
                    onClick={() => selectDate(day)}
                    aria-label={`Select ${dateValue}`}
                    aria-pressed={isSelected}
                    className={`mx-auto flex h-9 w-9 items-center justify-center rounded-xl text-sm transition ${
                      isSelected
                        ? "bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/25"
                        : isToday
                          ? "border border-blue-500/50 text-blue-400"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Calendar footer */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setIsOpen(false);
                }}
                className="text-xs font-medium text-slate-400 transition hover:text-white"
              >
                Clear date
              </button>

              <button
                type="button"
                onClick={goToToday}
                className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs font-semibold text-blue-400 transition hover:bg-blue-500/20"
              >
                Today
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// --------------------------------------------------
// Main modal
// --------------------------------------------------

const JobModal = ({ job, onClose, onSubmit }: JobModalProps) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState<JobFormData>({
    company: job?.company || "",
    companyWebsite: job?.companyWebsite || "",
    position: job?.position || "",
    status: job?.status || "Wishlist",
    employmentType: job?.employmentType || "Full-Time",
    workMode: job?.workMode || "On-site",
    location: job?.location || "",
    salary: {
      min: job?.salary?.min,
      max: job?.salary?.max,
      currency: job?.salary?.currency || "INR",
      period: job?.salary?.period || "Yearly",
    },
    jobUrl: job?.jobUrl || "",
    source: job?.source || "Other",
    appliedDate: job?.appliedDate?.slice(0, 10) || "",
    deadline: job?.deadline?.slice(0, 10) || "",
    contactPerson: {
      name: job?.contactPerson?.name || "",
      email: job?.contactPerson?.email || "",
      phone: job?.contactPerson?.phone || "",
    },
    notes: job?.notes || "",
  });

  const handleChange = <K extends keyof JobFormData>(
    field: K,
    value: JobFormData[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSalaryChange = (
    field: "min" | "max" | "currency" | "period",
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      salary: {
        ...previous.salary!,
        [field]:
          field === "min" || field === "max"
            ? value === ""
              ? undefined
              : Number(value)
            : value,
      },
    }));

    setError("");
  };

  const handleContactChange = (
    field: "name" | "email" | "phone",
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      contactPerson: {
        ...previous.contactPerson,
        [field]: value,
      },
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const min = form.salary?.min;
    const max = form.salary?.max;

    if (min !== undefined && max !== undefined && min > max) {
      setError("Minimum salary cannot be greater than maximum salary.");
      return;
    }

    if ((min !== undefined && min < 0) || (max !== undefined && max < 0)) {
      setError("Salary cannot be a negative value.");
      return;
    }

    if (form.appliedDate && form.deadline && form.deadline < form.appliedDate) {
      setError("Application deadline cannot be earlier than applied date.");
      return;
    }

    setLoading(true);

    try {
      await onSubmit({
        ...form,
        salary:
          min !== undefined || max !== undefined ? form.salary : undefined,
        contactPerson:
          form.contactPerson?.name ||
          form.contactPerson?.email ||
          form.contactPerson?.phone
            ? form.contactPerson
            : undefined,
      });
    } catch {
      setError("Unable to save this job. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15";

  const labelClass = "mb-2 block text-sm font-medium text-slate-300";

  const sectionClass =
    "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6";

  const sectionHeadingClass = "text-base font-semibold text-white";

  const selectClass = `${inputClass} cursor-pointer`;

  const SectionHeading = ({
    icon: Icon,
    title,
    description,
  }: {
    icon: typeof Building2;
    title: string;
    description: string;
  }) => (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
        <Icon size={19} />
      </div>

      <div>
        <h3 className={sectionHeadingClass}>{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-2 backdrop-blur-md sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-modal-title"
        className="flex h-[96dvh] max-h-[96dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 shadow-2xl shadow-black/50 sm:h-auto sm:max-h-[92dvh] sm:rounded-3xl"
      >
        {/* Header */}
        <div className="relative shrink-0 overflow-hidden border-b border-slate-800 bg-slate-900/95 px-5 py-5 sm:px-7">
          <div className="absolute -right-10 -top-20 h-48 w-48 rounded-full bg-blue-600/10 blur-3xl" />

          <div className="relative flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-600/20">
                <BriefcaseBusiness size={23} />
              </div>

              <div>
                <h2
                  id="job-modal-title"
                  className="text-lg font-bold text-white sm:text-xl"
                >
                  {job ? "Edit Job Application" : "Add New Job"}
                </h2>

                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  {job
                    ? "Update your application information."
                    : "Save a new opportunity and keep your job search organized."}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              aria-label="Close modal"
              className="rounded-xl border border-slate-700 bg-slate-800/70 p-2.5 text-slate-400 transition hover:border-slate-600 hover:bg-slate-700 hover:text-white disabled:opacity-50"
            >
              <X size={19} />
            </button>
          </div>
        </div>

        {/* Form content */}
        <form
          onSubmit={handleSubmit}
          className="hide-scrollbar min-h-0 flex-1 overflow-y-auto overflow-x-hidden"
        >
          <div className="space-y-5 p-4 sm:space-y-6 sm:p-7">
            {/* Job details */}
            <section className={sectionClass}>
              <SectionHeading
                icon={Building2}
                title="Job Details"
                description="Start with the company and position you're interested in."
              />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Company Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    required
                    maxLength={100}
                    value={form.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    className={inputClass}
                    placeholder="e.g. Google"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Job Position <span className="text-red-400">*</span>
                  </label>
                  <input
                    required
                    maxLength={100}
                    value={form.position}
                    onChange={(e) => handleChange("position", e.target.value)}
                    className={inputClass}
                    placeholder="e.g. Software Developer"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={14} className="text-slate-500" />
                      Location <span className="text-red-400">*</span>
                    </span>
                  </label>
                  <input
                    required
                    maxLength={100}
                    value={form.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                    className={inputClass}
                    placeholder="e.g. Indore, India"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    <span className="inline-flex items-center gap-2">
                      <Globe size={14} className="text-slate-500" />
                      Company Website
                    </span>
                  </label>
                  <input
                    type="url"
                    value={form.companyWebsite || ""}
                    onChange={(e) =>
                      handleChange("companyWebsite", e.target.value)
                    }
                    className={inputClass}
                    placeholder="https://company.com"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    <span className="inline-flex items-center gap-2">
                      <LinkIcon size={14} className="text-slate-500" />
                      Job Application Link
                    </span>
                  </label>
                  <input
                    type="url"
                    value={form.jobUrl || ""}
                    onChange={(e) => handleChange("jobUrl", e.target.value)}
                    className={inputClass}
                    placeholder="https://company.com/careers"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Where did you find this job?
                  </label>
                  <select
                    value={form.source || "Other"}
                    onChange={(e) =>
                      handleChange("source", e.target.value as JobSource)
                    }
                    className={selectClass}
                  >
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Naukri">Naukri</option>
                    <option value="Indeed">Indeed</option>
                    <option value="Company Website">Company Website</option>
                    <option value="Referral">Referral</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Application preferences */}
            <section className={sectionClass}>
              <SectionHeading
                icon={Layers}
                title="Application Details"
                description="Set the current stage and type of this opportunity."
              />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className={labelClass}>Application Status</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      handleChange("status", e.target.value as JobStatus)
                    }
                    className={selectClass}
                  >
                    <option value="Wishlist">Wishlist</option>
                    <option value="Applied">Applied</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Assessment">Assessment</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Withdrawn">Withdrawn</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Employment Type</label>
                  <select
                    value={form.employmentType}
                    onChange={(e) =>
                      handleChange(
                        "employmentType",
                        e.target.value as EmploymentType,
                      )
                    }
                    className={selectClass}
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                    <option value="Freelance">Freelance</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Work Mode</label>
                  <select
                    value={form.workMode}
                    onChange={(e) =>
                      handleChange("workMode", e.target.value as WorkMode)
                    }
                    className={selectClass}
                  >
                    <option value="On-site">On-site</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Salary */}
            <section className={sectionClass}>
              <SectionHeading
                icon={Wallet}
                title="Salary Expectations"
                description="Add the salary range offered for this position. This section is optional."
              />

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Minimum Salary</label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                        {form.salary?.currency === "INR"
                          ? "₹"
                          : form.salary?.currency === "USD"
                            ? "$"
                            : form.salary?.currency === "EUR"
                              ? "€"
                              : "£"}
                      </span>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={form.salary?.min ?? ""}
                        onChange={(e) =>
                          handleSalaryChange("min", e.target.value)
                        }
                        className={`${inputClass} pl-9`}
                        placeholder="300000"
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500">
                      Lowest expected amount
                    </p>
                  </div>

                  <div>
                    <label className={labelClass}>Maximum Salary</label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                        {form.salary?.currency === "INR"
                          ? "₹"
                          : form.salary?.currency === "USD"
                            ? "$"
                            : form.salary?.currency === "EUR"
                              ? "€"
                              : "£"}
                      </span>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={form.salary?.max ?? ""}
                        onChange={(e) =>
                          handleSalaryChange("max", e.target.value)
                        }
                        className={`${inputClass} pl-9`}
                        placeholder="600000"
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500">
                      Highest expected amount
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Currency</label>
                    <select
                      value={form.salary?.currency || "INR"}
                      onChange={(e) =>
                        handleSalaryChange("currency", e.target.value)
                      }
                      className={selectClass}
                    >
                      <option value="INR">INR (₹) - Indian Rupee</option>
                      <option value="USD">USD ($) - US Dollar</option>
                      <option value="EUR">EUR (€) - Euro</option>
                      <option value="GBP">GBP (£) - British Pound</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Salary Period</label>
                    <select
                      value={form.salary?.period || "Yearly"}
                      onChange={(e) =>
                        handleSalaryChange("period", e.target.value)
                      }
                      className={selectClass}
                    >
                      <option value="Hourly">Per Hour</option>
                      <option value="Monthly">Per Month</option>
                      <option value="Yearly">Per Year</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-lg bg-blue-500/5 p-3 text-xs leading-relaxed text-slate-400">
                  <Info size={15} className="mt-0.5 shrink-0 text-blue-400" />
                  <p>
                    You can enter only the minimum or maximum salary if the
                    company has not shared a complete range.
                  </p>
                </div>
              </div>
            </section>

            {/* Dates */}
            <section className={sectionClass}>
              <SectionHeading
                icon={CalendarDays}
                title="Important Dates"
                description="Keep track of when you applied and when the opportunity closes."
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <DateField
                  label="Applied Date"
                  value={form.appliedDate}
                  onChange={(value) => {
                    handleChange("appliedDate", value);
                    setError("");
                  }}
                  helperText="When did you apply?"
                />

                <DateField
                  label="Application Deadline"
                  value={form.deadline}
                  onChange={(value) => {
                    handleChange("deadline", value);
                    setError("");
                  }}
                  helperText="Last date to apply"
                />
              </div>
            </section>

            {/* Contact */}
            <section className={sectionClass}>
              <SectionHeading
                icon={UserRound}
                title="Contact Person"
                description="Save recruiter or HR details for future communication. Optional."
              />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className={labelClass}>Contact Name</label>
                  <input
                    value={form.contactPerson?.name || ""}
                    onChange={(e) =>
                      handleContactChange("name", e.target.value)
                    }
                    className={inputClass}
                    placeholder="HR / Recruiter"
                  />
                </div>

                <div>
                  <label className={labelClass}>Email Address</label>
                  <input
                    type="email"
                    value={form.contactPerson?.email || ""}
                    onChange={(e) =>
                      handleContactChange("email", e.target.value)
                    }
                    className={inputClass}
                    placeholder="hr@company.com"
                  />
                </div>

                <div>
                  <label className={labelClass}>Phone Number</label>
                  <input
                    type="tel"
                    value={form.contactPerson?.phone || ""}
                    onChange={(e) =>
                      handleContactChange("phone", e.target.value)
                    }
                    className={inputClass}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </section>

            {/* Notes */}
            <section className={sectionClass}>
              <SectionHeading
                icon={FileText}
                title="Additional Notes"
                description="Add interview details, follow-up reminders or anything important."
              />

              <textarea
                rows={4}
                maxLength={2000}
                value={form.notes || ""}
                onChange={(e) => handleChange("notes", e.target.value)}
                className={`${inputClass} resize-y`}
                placeholder="e.g. HR round scheduled, follow up next week..."
              />

              <p className="mt-2 text-right text-xs text-slate-500">
                {(form.notes || "").length}/2000 characters
              </p>
            </section>

            {/* Error message */}
            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300"
              >
                <Info size={18} className="mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <div className="flex items-center gap-2 pb-1 text-xs text-slate-500">
              <CheckCircle2 size={15} className="text-emerald-400" />
              Your job application details are saved to your account.
            </div>
          </div>

          {/* Sticky footer */}
          <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t border-slate-800 bg-slate-950/95 px-4 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="hidden items-center gap-2 text-xs text-slate-500 sm:flex">
              <Clock3 size={14} />
              {job
                ? "Changes will update this application."
                : "You can edit these details later."}
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="flex-1 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white disabled:opacity-50 sm:flex-none"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
              >
                {loading ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Save size={17} />
                )}

                {loading
                  ? "Saving..."
                  : job
                    ? "Update Application"
                    : "Save Application"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobModal;
