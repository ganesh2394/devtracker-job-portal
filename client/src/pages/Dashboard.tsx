import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  BriefcaseBusiness,
  Loader2,
  RefreshCw,
  Sparkles,
  Search,
  FileCheck2,
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import StatsGrid from "../components/StatsGrid";
import FilterBar from "../components/FilterBar";
import JobCard from "../components/JobCard";
import JobModal, { type JobFormData } from "../components/JobModal";

import type {
  IJob,
  JobStatus,
  WorkMode,
  EmploymentType,
} from "../types/job.types";

interface JobsResponse {
  success: boolean;
  count: number;
  jobs: IJob[];
}

const Dashboard = () => {
  const { user } = useAuth();

  const [jobs, setJobs] = useState<IJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<IJob | null>(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<JobStatus | "">("");
  const [workMode, setWorkMode] = useState<WorkMode | "">("");
  const [employmentType, setEmploymentType] = useState<EmploymentType | "">("");

  // Fetch Jobs
  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get<JobsResponse>("/jobs");
      setJobs(response.data.jobs || []);
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
      setError("Unable to load your job applications. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchJobs();
  }, [fetchJobs]);

  // Statistics
  const stats = useMemo(
    () => ({
      total: jobs.length,
      applied: jobs.filter((job) => job.status === "Applied").length,
      interviewing: jobs.filter((job) => job.status === "Interviewing").length,
      offers: jobs.filter((job) => job.status === "Offer").length,
    }),
    [jobs],
  );

  // Search and Filters
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        job.company.toLowerCase().includes(searchText) ||
        job.position.toLowerCase().includes(searchText) ||
        job.location.toLowerCase().includes(searchText);

      const matchesStatus = !status || job.status === status;
      const matchesWorkMode = !workMode || job.workMode === workMode;

      const matchesEmploymentType =
        !employmentType || job.employmentType === employmentType;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesWorkMode &&
        matchesEmploymentType
      );
    });
  }, [jobs, search, status, workMode, employmentType]);

  // Reset Filters
  const clearFilters = () => {
    setSearch("");
    setStatus("");
    setWorkMode("");
    setEmploymentType("");
  };

  // Open Add Modal
  const handleAddJob = () => {
    setSelectedJob(null);
    setModalOpen(true);
  };

  // Open Edit Modal
  const handleEditJob = (job: IJob) => {
    setSelectedJob(job);
    setModalOpen(true);
  };

  // Create or Update Job
  const handleSubmitJob = async (data: JobFormData) => {
    try {
      if (selectedJob) {
        await api.patch(`/jobs/${selectedJob._id}`, data);
        toast.success("Job application updated successfully!");
      } else {
        await api.post("/jobs", data);
        toast.success("Job application added successfully!");
      }

      setModalOpen(false);
      setSelectedJob(null);

      await fetchJobs();
    } catch (err) {
      console.error("Failed to save job:", err);
      toast.error("Failed to save job application.");
      throw err;
    }
  };

  // Delete Job
  const handleDeleteJob = async (job: IJob) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the application for ${job.position} at ${job.company}?`,
    );

    if (!confirmed) return;

    try {
      await api.delete(`/jobs/${job._id}`);

      setJobs((prev) => prev.filter((item) => item._id !== job._id));

      toast.success("Job application deleted successfully!");
    } catch (err) {
      console.error("Failed to delete job:", err);
      toast.error("Failed to delete job application.");
    }
  };

  return (
    <div className="min-h-screen bg-[#080e1b] text-white">
      <Navbar />

      <main className="relative mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -top-20 right-0 -z-0 h-72 w-72 rounded-full bg-blue-600/[0.07] blur-[100px]" />

        {/* Welcome Header */}
        <section className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/50 p-6 shadow-2xl shadow-black/10 sm:p-8 lg:flex-row lg:items-center">
          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-300">
              <Sparkles size={14} />
              Your Career Workspace
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Keep your career journey organized. Track applications, prepare
              for interviews, and stay on top of every opportunity.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 size={15} className="text-emerald-400" />
                Your applications, organized
              </span>
              <span className="hidden text-slate-700 sm:inline">•</span>
              <span>One workspace. Every opportunity.</span>
            </div>
          </div>

          <div className="relative flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <button
              onClick={handleAddJob}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
            >
              <Plus size={19} />
              Add New Application
            </button>

            <button
              onClick={() => void fetchJobs()}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-white">Your Overview</h2>
            <p className="mt-1 text-sm text-slate-500">
              A quick look at your job search progress.
            </p>
          </div>

          <StatsGrid
            total={stats.total}
            applied={stats.applied}
            interviewing={stats.interviewing}
            offers={stats.offers}
          />
        </section>

        {/* Job Applications */}
        <section className="space-y-5">
          {/* Section Header */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2">
                <BriefcaseBusiness size={20} className="text-blue-400" />
                <h2 className="text-xl font-bold text-white">
                  Job Applications
                </h2>
              </div>

              <p className="mt-2 text-sm text-slate-400">
                Keep track of every company and opportunity you apply to.
              </p>
            </div>

            {!loading && !error && (
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.08] bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-400">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                Showing {filteredJobs.length} of {jobs.length} applications
              </div>
            )}
          </div>

          {/* Filters */}
          <FilterBar
            search={search}
            status={status}
            workMode={workMode}
            employmentType={employmentType}
            onSearchChange={setSearch}
            onStatusChange={setStatus}
            onWorkModeChange={setWorkMode}
            onEmploymentTypeChange={setEmploymentType}
            onClear={clearFilters}
          />

          {/* Loading State */}
          {loading && (
            <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-slate-900/50">
              <Loader2 className="h-9 w-9 animate-spin text-blue-400" />
              <p className="mt-4 text-sm font-medium text-slate-300">
                Loading your applications...
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Please wait a moment.
              </p>
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.04] px-6 py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10">
                <RefreshCw className="h-6 w-6 text-red-400" />
              </div>

              <h3 className="mt-4 text-lg font-semibold text-white">
                Something went wrong
              </h3>

              <p className="mt-2 text-sm text-slate-400">{error}</p>

              <button
                onClick={() => void fetchJobs()}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-500/10 px-5 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredJobs.length === 0 && (
            <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-b from-slate-900 to-slate-900/50 px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/10 bg-blue-500/10">
                {jobs.length === 0 ? (
                  <BriefcaseBusiness className="h-8 w-8 text-blue-400" />
                ) : (
                  <Search className="h-8 w-8 text-blue-400" />
                )}
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                {jobs.length === 0
                  ? "Your journey starts here!"
                  : "No matching applications"}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                {jobs.length === 0
                  ? "You haven't added any job applications yet. Start organizing your career journey by adding your first opportunity."
                  : "We couldn't find any applications matching your search or filters. Try adjusting your filters."}
              </p>

              {jobs.length === 0 ? (
                <button
                  onClick={handleAddJob}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                >
                  <Plus size={18} />
                  Add Your First Application
                </button>
              ) : (
                <button
                  onClick={clearFilters}
                  className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          )}

          {/* Job Cards */}
          {!loading && !error && filteredJobs.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job._id}
                  job={job}
                  onEdit={handleEditJob}
                  onDelete={handleDeleteJob}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <JobModal
          job={selectedJob}
          onClose={() => {
            setModalOpen(false);
            setSelectedJob(null);
          }}
          onSubmit={handleSubmitJob}
        />
      )}
    </div>
  );
};

export default Dashboard;
