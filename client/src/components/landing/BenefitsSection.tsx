import {
  Zap,
  LayoutDashboard,
  LockKeyhole,
  Smartphone,
  Target,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: Zap,
    title: "Simple and Fast",
    description:
      "Add, update, and manage job applications through a clean and easy-to-use workflow.",
    color: "text-amber-400",
    iconBg: "border-amber-500/20 bg-amber-500/10",
    glow: "group-hover:shadow-amber-500/5",
  },
  {
    icon: LayoutDashboard,
    title: "Everything in One Place",
    description:
      "Keep company details, job positions, application statuses, and notes organized.",
    color: "text-blue-400",
    iconBg: "border-blue-500/20 bg-blue-500/10",
    glow: "group-hover:shadow-blue-500/5",
  },
  {
    icon: LockKeyhole,
    title: "Your Data Stays Private",
    description:
      "Access your personal job application records through your authenticated account.",
    color: "text-emerald-400",
    iconBg: "border-emerald-500/20 bg-emerald-500/10",
    glow: "group-hover:shadow-emerald-500/5",
  },
  {
    icon: Smartphone,
    title: "Responsive Experience",
    description:
      "Manage your job search comfortably on desktop, tablet, and mobile devices.",
    color: "text-purple-400",
    iconBg: "border-purple-500/20 bg-purple-500/10",
    glow: "group-hover:shadow-purple-500/5",
  },
  {
    icon: Target,
    title: "Stay Focused",
    description:
      "Get a clear overview of your applications and stay focused on your career goals.",
    color: "text-cyan-400",
    iconBg: "border-cyan-500/20 bg-cyan-500/10",
    glow: "group-hover:shadow-cyan-500/5",
  },
  {
    icon: Clock,
    title: "Save Valuable Time",
    description:
      "Find important application details quickly instead of searching through scattered notes.",
    color: "text-rose-400",
    iconBg: "border-rose-500/20 bg-rose-500/10",
    glow: "group-hover:shadow-rose-500/5",
  },
];

const highlights = [
  "Manage applications from one unified dashboard",
  "Keep track of interview rounds and status updates",
  "Access your personal records securely",
];

const BenefitsSection = () => {
  return (
    <section
      id="benefits"
      className="relative isolate overflow-hidden scroll-mt-20 bg-slate-950 py-20 sm:py-24 lg:py-28"
    >
      {/* Background Effects */}
      <div
        className="pointer-events-none absolute -right-40 top-1/3 -z-10 h-[500px] w-[500px] rounded-full bg-indigo-600/[0.08] blur-[140px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-blue-600/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Content */}
          <div className="lg:col-span-5">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
              <Sparkles size={14} />
              Why Choose DevTracker?
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.8rem]">
              Make Your Job Search
              <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                More Organized
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
              Job searching can get complicated with multiple companies,
              applications, interviews, and follow-ups. DevTracker brings
              everything together in one organized workspace.
            </p>

            {/* Highlights */}
            <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-7">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                  </div>

                  <p className="text-sm leading-6 text-slate-300">{item}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-9">
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/30"
              >
                Get Started for Free
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Mini Dashboard Highlight */}
            <div className="mt-10 max-w-md rounded-2xl border border-white/[0.08] bg-slate-900/70 p-5 shadow-xl shadow-black/20 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
                    <LayoutDashboard size={19} className="text-blue-400" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Your Job Dashboard
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      All your applications in one place
                    </p>
                  </div>
                </div>

                <TrendingUp size={19} className="text-emerald-400" />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-white/[0.06] bg-slate-950/70 p-3">
                  <p className="text-lg font-bold text-white">Jobs</p>
                  <p className="mt-1 text-[11px] text-slate-500">Tracked</p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-slate-950/70 p-3">
                  <p className="text-lg font-bold text-blue-400">Status</p>
                  <p className="mt-1 text-[11px] text-slate-500">Updated</p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-slate-950/70 p-3">
                  <p className="text-lg font-bold text-emerald-400">Notes</p>
                  <p className="mt-1 text-[11px] text-slate-500">Saved</p>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-slate-600">
                Illustrative dashboard preview
              </p>
            </div>
          </div>

          {/* Right Benefit Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.16] hover:bg-slate-900/90 hover:shadow-xl ${benefit.glow}`}
                >
                  {/* Hover Glow */}
                  <div
                    className="pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-full bg-white/[0.03] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="relative">
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`inline-flex rounded-xl border p-3 transition-transform duration-300 group-hover:scale-110 ${benefit.iconBg}`}
                      >
                        <Icon size={21} className={benefit.color} />
                      </div>

                      <span className="text-xs font-medium tracking-widest text-slate-600">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-base font-bold tracking-tight text-white">
                      {benefit.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-6 text-slate-400">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
