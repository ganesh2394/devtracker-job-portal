import { Link } from "react-router-dom";
import {
  ArrowRight,
  Rocket,
  CheckCircle2,
  Sparkles,
  BriefcaseBusiness,
  TrendingUp,
} from "lucide-react";

const CTASection = () => {
  return (
    <section
      id="get-started"
      className="relative isolate overflow-hidden bg-slate-950 py-20 sm:py-24 lg:py-28"
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[500px] w-[min(100%,900px)] -translate-x-1/2 rounded-full bg-blue-600/[0.10] blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Outer Glow */}
        <div className="relative">
          <div
            className="pointer-events-none absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-blue-600/30 via-cyan-500/20 to-indigo-600/30 opacity-70 blur-xl"
            aria-hidden="true"
          />

          {/* Main CTA Card */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.10] bg-slate-900/90 px-6 py-14 text-center shadow-2xl shadow-black/40 backdrop-blur-2xl sm:px-12 sm:py-16 lg:px-20 lg:py-20">
            {/* Grid Background */}
            <div
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,#000_40%,transparent_100%)]"
              aria-hidden="true"
            />

            {/* Spotlight */}
            <div
              className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[min(90%,500px)] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[100px]"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-3xl">
              {/* Icon */}
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl shadow-blue-500/25">
                <Rocket size={28} />
              </div>

              {/* Label */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
                <Sparkles size={14} />
                Start Your Journey
              </div>

              {/* Heading */}
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Your Next Opportunity
                <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  Starts with Organization.
                </span>
              </h2>

              {/* Description */}
              <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
                Stop managing your job search through scattered notes and
                spreadsheets. Create your free account and bring your job
                applications, progress, and important details together with
                DevTracker.
              </p>

              {/* CTA Buttons */}
              <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/register"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/30 sm:text-base"
                >
                  Create Free Account
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08] hover:text-white sm:text-base"
                >
                  Already Have an Account?
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-t border-white/[0.08] pt-7">
                <span className="flex items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  Free to get started
                </span>

                <span className="flex items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm">
                  <BriefcaseBusiness size={16} className="text-blue-400" />
                  Personal job dashboard
                </span>

                <span className="flex items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm">
                  <TrendingUp size={16} className="text-cyan-400" />
                  Track your progress
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <p className="mt-8 text-center text-xs text-slate-600">
          Take the next step in your career journey with DevTracker.
        </p>
      </div>
    </section>
  );
};

export default CTASection;
