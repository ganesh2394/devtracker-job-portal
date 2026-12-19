import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  BriefcaseBusiness,
  CalendarDays,
  Trophy,
  Clock3,
  MoreHorizontal,
  ArrowUpRight,
} from "lucide-react";

const HeroSection = () => {
  const stats = [
    {
      label: "Applications",
      value: "24",
      trend: "+4 this week",
      icon: BriefcaseBusiness,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Interviews",
      value: "08",
      trend: "In progress",
      icon: CalendarDays,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Offers",
      value: "03",
      trend: "Congratulations!",
      icon: Trophy,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "In Progress",
      value: "13",
      trend: "Being reviewed",
      icon: Clock3,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  const recentJobs = [
    {
      initial: "G",
      logoBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      company: "Google",
      role: "Frontend Developer",
      location: "Remote",
      status: "Applied",
      badgeStyle: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    {
      initial: "M",
      logoBg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      company: "Microsoft",
      role: "Software Engineer",
      location: "Hybrid",
      status: "Interview",
      badgeStyle: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    },
    {
      initial: "A",
      logoBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      company: "Amazon",
      role: "React Developer",
      location: "Bengaluru",
      status: "Offer",
      badgeStyle: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
  ];

  return (
    <section
      id="home"
      className="relative isolate scroll-mt-24 overflow-hidden pt-20"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_70%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[130px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute right-0 top-40 -z-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid min-w-0 items-center gap-14 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* LEFT CONTENT */}
          <div className="min-w-0 text-center lg:text-left">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300 shadow-inner shadow-blue-400/10 sm:text-sm">
              <Sparkles size={15} className="text-blue-400" />
              Your Career Journey, Organized
            </div>

            {/* Heading */}
            <h1 className="mx-auto max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:mx-0 lg:text-6xl xl:text-7xl">
              Track Your Job Search.
              <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Stay Ahead.
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8 lg:mx-0 lg:text-lg">
              Manage every job application, track interview progress, and
              organize your career opportunities in one simple workspace. Spend
              less time managing spreadsheets and more time preparing for your
              next opportunity.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/25 ring-1 ring-white/20 transition duration-200 hover:-translate-y-0.5 hover:from-blue-500 hover:to-blue-400 hover:shadow-blue-500/40 sm:text-base"
              >
                Get Started Free
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-sm transition duration-200 hover:border-white/20 hover:bg-white/[0.08] hover:text-white sm:text-base"
              >
                Sign In
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 text-xs text-slate-400 sm:text-sm lg:justify-start">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                Simple to use
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                Organized workflow
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                Track every opportunity
              </span>
            </div>
          </div>

          {/* RIGHT DASHBOARD PREVIEW */}
          <div className="relative mx-auto w-full min-w-0 max-w-2xl lg:max-w-none">
            {/* Outer Glow */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-600/20 via-cyan-500/10 to-purple-600/20 opacity-80 blur-2xl"
              aria-hidden="true"
            />

            {/* Floating Top Label */}
            <div className="absolute -top-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-slate-900/95 px-4 py-2 shadow-xl shadow-black/30 sm:left-8 sm:translate-x-0">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[11px] font-medium text-slate-300 sm:text-xs">
                Your career, in one place
              </span>
            </div>

            {/* Dashboard Window */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1729]/95 shadow-2xl shadow-black/50 backdrop-blur-xl sm:rounded-3xl">
              {/* Top Navigation */}
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-4 sm:px-6 sm:py-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-600/20">
                    <BriefcaseBusiness size={18} className="text-white" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-white sm:text-base">
                      DevTracker
                    </h3>
                    <p className="text-[10px] text-slate-500 sm:text-xs">
                      Career Dashboard
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                  <span className="hidden rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-medium text-emerald-400 sm:inline-flex sm:text-xs">
                    Dashboard Preview
                  </span>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-800 text-xs font-bold text-blue-300">
                    U
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="space-y-5 p-4 sm:space-y-6 sm:p-6">
                {/* Dashboard Heading */}
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-blue-400 sm:text-xs">
                      Overview
                    </p>

                    <h3 className="mt-1 truncate text-lg font-bold text-white sm:text-xl">
                      Welcome back!
                    </h3>

                    <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                      Here's your job search progress.
                    </p>
                  </div>

                  <div className="shrink-0 rounded-xl border border-white/[0.07] bg-white/[0.03] p-2.5">
                    <MoreHorizontal size={19} className="text-slate-400" />
                  </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3">
                  {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="group min-w-0 rounded-xl border border-white/[0.07] bg-slate-950/70 p-3 transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-slate-900 sm:p-3.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className={`rounded-lg p-1.5 ${item.bg}`}>
                            <Icon size={15} className={item.color} />
                          </div>

                          <ArrowUpRight
                            size={13}
                            className="text-slate-600 transition group-hover:text-slate-300"
                          />
                        </div>

                        <p
                          className={`mt-3 text-xl font-bold sm:text-2xl ${item.color}`}
                        >
                          {item.value}
                        </p>

                        <p className="mt-1 truncate text-[10px] font-medium text-slate-300 sm:text-xs">
                          {item.label}
                        </p>

                        <p className="mt-1 hidden truncate text-[9px] text-slate-500 sm:block sm:text-[10px]">
                          {item.trend}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Progress Overview */}
                <div className="rounded-xl border border-white/[0.07] bg-gradient-to-r from-blue-500/[0.08] to-indigo-500/[0.04] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-white sm:text-sm">
                        Application Activity
                      </p>
                      <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                        Your application pipeline
                      </p>
                    </div>

                    <div className="rounded-lg bg-blue-500/10 px-2.5 py-1.5 text-xs font-bold text-blue-300">
                      24 Total
                    </div>
                  </div>

                  <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="w-[42%] rounded-l-full bg-blue-500" />
                    <div className="w-[25%] bg-purple-500" />
                    <div className="w-[13%] bg-emerald-500" />
                    <div className="w-[20%] rounded-r-full bg-amber-500" />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {[
                      { label: "Applied", color: "bg-blue-500" },
                      { label: "Interview", color: "bg-purple-500" },
                      { label: "Offers", color: "bg-emerald-500" },
                      { label: "Other", color: "bg-amber-500" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-1.5"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${item.color}`}
                        />
                        <span className="text-[9px] text-slate-400 sm:text-[10px]">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Applications */}
                <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-slate-950/70">
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] px-4 py-3.5 sm:px-5">
                    <div>
                      <h4 className="text-xs font-semibold text-white sm:text-sm">
                        Recent Applications
                      </h4>
                      <p className="mt-1 text-[10px] text-slate-500">
                        Stay updated with your opportunities
                      </p>
                    </div>

                    <span className="shrink-0 rounded-lg bg-blue-500/10 px-2.5 py-1.5 text-[10px] font-semibold text-blue-400">
                      Sample
                    </span>
                  </div>

                  <div className="divide-y divide-white/[0.06]">
                    {recentJobs.map((job) => (
                      <div
                        key={job.company}
                        className="flex min-w-0 items-center justify-between gap-2 px-3 py-3 transition hover:bg-white/[0.02] sm:gap-3 sm:px-5"
                      >
                        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-sm font-bold ${job.logoBg}`}
                          >
                            {job.initial}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-white sm:text-sm">
                              {job.company}
                            </p>

                            <p className="truncate text-[10px] text-slate-500 sm:text-xs">
                              {job.role} · {job.location}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-semibold sm:px-2.5 sm:text-[10px] ${job.badgeStyle}`}
                        >
                          {job.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preview Footer */}
                <div className="flex items-center justify-center gap-2 border-t border-white/[0.06] pt-4">
                  <Sparkles size={12} className="text-blue-400" />
                  <p className="text-center text-[10px] text-slate-500 sm:text-xs">
                    A smarter way to organize your career journey.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Bottom Card - Desktop */}
            <div className="absolute -bottom-5 -right-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/95 p-3 shadow-xl shadow-black/30 backdrop-blur-xl sm:flex lg:-right-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                <TrendingUp size={19} className="text-emerald-400" />
              </div>

              <div>
                <p className="text-xs font-semibold text-white">
                  Stay Organized
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Every opportunity matters
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
