import { useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Plus,
  Search,
  Sparkles,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";

type ApplicationStatus = "Applied" | "Interviewing" | "Offer" | "Rejected";

interface Application {
  initial: string;
  company: string;
  position: string;
  location: string;
  status: ApplicationStatus;
  date: string;
  logoBg: string;
  badgeStyle: string;
}

const applications: Application[] = [
  {
    initial: "G",
    logoBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    company: "Google",
    position: "Frontend Developer",
    location: "Bengaluru",
    status: "Applied",
    date: "Dec 15, 2026",
    badgeStyle: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    initial: "M",
    logoBg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    company: "Microsoft",
    position: "Software Engineer",
    location: "Hyderabad",
    status: "Interviewing",
    date: "Dec 12, 2026",
    badgeStyle: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  },
  {
    initial: "A",
    logoBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    company: "Amazon",
    position: "React Developer",
    location: "Remote",
    status: "Offer",
    date: "Dec 10, 2026",
    badgeStyle: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  {
    initial: "N",
    logoBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    company: "Netflix",
    position: "UI Developer",
    location: "Remote",
    status: "Applied",
    date: "Dec 08, 2026",
    badgeStyle: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    initial: "A",
    logoBg: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    company: "Adobe",
    position: "React Engineer",
    location: "Noida",
    status: "Rejected",
    date: "Dec 05, 2026",
    badgeStyle: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  },
];

const filters = ["All", "Applied", "Interviewing", "Offer"] as const;

type FilterType = (typeof filters)[number];

const PreviewSection = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [search, setSearch] = useState("");

  const stats = [
    {
      label: "Applications",
      value: "24",
      subtext: "Total tracked",
      icon: BriefcaseBusiness,
      color: "text-blue-400",
      iconBg: "bg-blue-500/10",
      glow: "from-blue-500/[0.08]",
    },
    {
      label: "Interviews",
      value: "08",
      subtext: "33% conversion",
      icon: CalendarDays,
      color: "text-purple-400",
      iconBg: "bg-purple-500/10",
      glow: "from-purple-500/[0.08]",
    },
    {
      label: "Offers",
      value: "03",
      subtext: "Great progress",
      icon: CheckCircle2,
      color: "text-emerald-400",
      iconBg: "bg-emerald-500/10",
      glow: "from-emerald-500/[0.08]",
    },
    {
      label: "Pending",
      value: "13",
      subtext: "Awaiting response",
      icon: Clock3,
      color: "text-amber-400",
      iconBg: "bg-amber-500/10",
      glow: "from-amber-500/[0.08]",
    },
  ];

  const counts = useMemo(() => {
    return {
      All: applications.length,
      Applied: applications.filter((app) => app.status === "Applied").length,
      Interviewing: applications.filter((app) => app.status === "Interviewing")
        .length,
      Offer: applications.filter((app) => app.status === "Offer").length,
    };
  }, []);

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesStatus =
        activeFilter === "All" || app.status === activeFilter;

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        app.company.toLowerCase().includes(searchText) ||
        app.position.toLowerCase().includes(searchText) ||
        app.location.toLowerCase().includes(searchText);

      return matchesStatus && matchesSearch;
    });
  }, [activeFilter, search]);

  return (
    <section
      id="preview"
      className="relative isolate scroll-mt-24 overflow-hidden border-y border-white/[0.07] bg-[#0a1221] py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-blue-300 sm:text-xs">
            <Sparkles size={14} />
            Explore DevTracker
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your Entire Job Search.
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              One Organized Workspace.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            No more scattered spreadsheets or forgotten follow-ups. Organize
            applications, track interview progress and manage opportunities from
            one simple dashboard.
          </p>
        </div>

        {/* Dashboard Preview */}
        <div className="relative mx-auto max-w-6xl">
          {/* Glow */}
          <div
            className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-500/15 via-cyan-500/[0.04] to-purple-500/15 blur-2xl"
            aria-hidden="true"
          />

          {/* Main Window */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1729] shadow-2xl shadow-black/40 sm:rounded-3xl">
            {/* App Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-slate-900/70 px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-600/20">
                  <BriefcaseBusiness size={19} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-white sm:text-base">
                    DevTracker
                  </h3>
                  <p className="text-[10px] text-slate-500 sm:text-xs">
                    Application Management
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="text-[10px] font-semibold text-emerald-400 sm:text-xs">
                  Live Preview
                </span>
              </div>
            </div>

            {/* Dashboard Body */}
            <div className="space-y-7 p-4 sm:p-6 lg:p-8">
              {/* Dashboard Title */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-blue-400">
                    Workspace Overview
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    Application Overview
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    Everything you need to manage your career journey.
                  </p>
                </div>

                <button
                  type="button"
                  disabled
                  title="Sample dashboard preview"
                  className="inline-flex w-fit cursor-default items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white opacity-90 shadow-lg shadow-blue-600/20 sm:text-sm"
                >
                  <Plus size={16} />
                  Add Application
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className={`group relative min-w-0 overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br ${stat.glow} to-slate-950 p-4 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-xl hover:shadow-black/20 sm:p-5`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-[11px] font-medium text-slate-400 sm:text-xs">
                          {stat.label}
                        </p>

                        <div
                          className={`shrink-0 rounded-lg p-2 ${stat.iconBg}`}
                        >
                          <Icon size={16} className={stat.color} />
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-1">
                        <p
                          className={`text-2xl font-bold tracking-tight sm:text-3xl ${stat.color}`}
                        >
                          {stat.value}
                        </p>

                        <ArrowUpRight
                          size={15}
                          className="text-slate-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-300"
                        />
                      </div>

                      <p className="mt-2 truncate text-[10px] text-slate-500 sm:text-xs">
                        {stat.subtext}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Applications Panel */}
              <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-950/50">
                {/* Panel Heading */}
                <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] p-4 sm:flex-row sm:items-center sm:px-5 sm:py-5">
                  <div>
                    <h4 className="text-sm font-bold text-white sm:text-base">
                      Recent Applications
                    </h4>

                    <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                      Track and organize your opportunities.
                    </p>
                  </div>

                  <div className="flex w-full items-center gap-2 rounded-xl border border-white/[0.08] bg-slate-900 px-3 py-2.5 sm:w-64">
                    <Search size={15} className="shrink-0 text-slate-500" />

                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search company or role..."
                      aria-label="Search sample applications"
                      className="w-full min-w-0 bg-transparent text-xs text-white outline-none placeholder:text-slate-600"
                    />
                  </div>
                </div>

                {/* Filter Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal size={14} className="text-slate-500" />
                    <span className="text-[10px] font-medium text-slate-400 sm:text-xs">
                      Filter by status
                    </span>
                  </div>

                  <span className="text-[10px] text-slate-500">
                    {filteredApplications.length} results
                  </span>
                </div>

                <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-none sm:px-5">
                  {filters.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      aria-pressed={activeFilter === filter}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-[11px] font-semibold transition sm:text-xs ${
                        activeFilter === filter
                          ? "border-blue-500/30 bg-blue-500/15 text-blue-300"
                          : "border-white/[0.06] bg-white/[0.02] text-slate-400 hover:border-white/15 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      {filter}
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[9px] ${
                          activeFilter === filter
                            ? "bg-blue-500/20 text-blue-200"
                            : "bg-white/[0.06] text-slate-500"
                        }`}
                      >
                        {counts[filter]}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Application List */}
                <div className="divide-y divide-white/[0.06]">
                  {filteredApplications.length > 0 ? (
                    filteredApplications.map((job) => (
                      <div
                        key={job.company}
                        className="group flex min-w-0 items-center justify-between gap-3 px-4 py-4 transition hover:bg-white/[0.025] sm:px-5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-bold ${job.logoBg}`}
                          >
                            {job.initial}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-white sm:text-sm">
                              {job.company}
                            </p>

                            <p className="mt-1 truncate text-[10px] text-slate-400 sm:text-xs">
                              {job.position}
                            </p>

                            <div className="mt-1.5 flex items-center gap-1 text-[10px] text-slate-500 sm:text-xs">
                              <MapPin size={11} />
                              <span className="truncate">{job.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold sm:px-3 sm:text-[10px] ${job.badgeStyle}`}
                          >
                            {job.status}
                          </span>

                          <span className="text-[9px] text-slate-500 sm:text-[10px]">
                            {job.date}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-12 text-center">
                      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800">
                        <Search size={19} className="text-slate-400" />
                      </div>

                      <p className="mt-3 text-sm font-semibold text-white">
                        No applications found
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Try another search or status filter.
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setSearch("");
                          setActiveFilter("All");
                        }}
                        className="mt-4 text-xs font-semibold text-blue-400 hover:text-blue-300"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>

                {/* Panel Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-slate-900/40 px-4 py-3 sm:px-5">
                  <span className="text-[10px] text-slate-500">
                    Demo data · Not connected to an account
                  </span>

                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-blue-400">
                    Organized. Focused. Ready.
                    <ArrowUpRight size={12} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Benefits */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              icon: BriefcaseBusiness,
              title: "All Applications",
              description: "Keep every opportunity organized.",
            },
            {
              icon: CalendarDays,
              title: "Track Progress",
              description: "Know where every application stands.",
            },
            {
              icon: CheckCircle2,
              title: "Stay Focused",
              description: "Spend more time on your next opportunity.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition hover:border-blue-500/20 hover:bg-blue-500/[0.03]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
                  <Icon size={18} className="text-blue-400" />
                </div>

                <div className="min-w-0">
                  <h4 className="text-xs font-semibold text-white sm:text-sm">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PreviewSection;
