import type { JobStatus, WorkMode, EmploymentType } from "../types/job.types";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";

interface FilterBarProps {
  search: string;
  status: JobStatus | "";
  workMode: WorkMode | "";
  employmentType: EmploymentType | "";
  onSearchChange: (value: string) => void;
  onStatusChange: (value: JobStatus | "") => void;
  onWorkModeChange: (value: WorkMode | "") => void;
  onEmploymentTypeChange: (value: EmploymentType | "") => void;
  onClear: () => void;
}

const FilterBar = ({
  search,
  status,
  workMode,
  employmentType,
  onSearchChange,
  onStatusChange,
  onWorkModeChange,
  onEmploymentTypeChange,
  onClear,
}: FilterBarProps) => {
  const activeFilters = [
    search.trim(),
    status,
    workMode,
    employmentType,
  ].filter(Boolean).length;

  const selectClass =
    "w-full appearance-none rounded-xl border border-white/[0.08] bg-slate-950/70 px-4 py-3 text-sm text-slate-200 outline-none transition hover:border-white/20 focus:border-blue-500/70 focus:ring-4 focus:ring-blue-500/10";

  return (
    <div className="rounded-2xl border border-white/[0.07] bg-slate-900/70 p-5 shadow-lg shadow-black/5 sm:p-6">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10">
            <SlidersHorizontal size={17} className="text-blue-400" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">
              Find Applications
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Search and filter your job opportunities
            </p>
          </div>
        </div>

        {activeFilters > 0 && (
          <button
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-blue-400 transition hover:bg-blue-500/10 hover:text-blue-300"
          >
            <RotateCcw size={13} />
            Clear filters ({activeFilters})
          </button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {/* Search */}
        <div className="relative sm:col-span-2 xl:col-span-1">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search company, role, location..."
            aria-label="Search applications"
            className="w-full rounded-xl border border-white/[0.08] bg-slate-950/70 py-3 pl-10 pr-10 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-blue-500/70 focus:ring-4 focus:ring-blue-500/10"
          />

          {search && (
            <button
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition hover:bg-white/10 hover:text-white"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Status */}
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value as JobStatus | "")}
          aria-label="Filter by application status"
          className={selectClass}
        >
          <option value="">All Statuses</option>
          <option value="Wishlist">Wishlist</option>
          <option value="Applied">Applied</option>
          <option value="Interviewing">Interviewing</option>
          <option value="Assessment">Assessment</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>

        {/* Work Mode */}
        <select
          value={workMode}
          onChange={(e) => onWorkModeChange(e.target.value as WorkMode | "")}
          aria-label="Filter by work mode"
          className={selectClass}
        >
          <option value="">All Work Modes</option>
          <option value="On-site">On-site</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
        </select>

        {/* Employment Type */}
        <select
          value={employmentType}
          onChange={(e) =>
            onEmploymentTypeChange(e.target.value as EmploymentType | "")
          }
          aria-label="Filter by employment type"
          className={selectClass}
        >
          <option value="">All Employment Types</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
          <option value="Freelance">Freelance</option>
        </select>
      </div>

      {/* Active Filter Indicator */}
      {activeFilters > 0 && (
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          {activeFilters} active {activeFilters === 1 ? "filter" : "filters"}
          <span className="text-slate-700">•</span>
          Results update automatically
        </div>
      )}
    </div>
  );
};

export default FilterBar;
