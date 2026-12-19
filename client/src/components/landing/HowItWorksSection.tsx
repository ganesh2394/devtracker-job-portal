import {
  UserPlus,
  BriefcaseBusiness,
  TrendingUp,
  ChevronRight,
  Sparkles,
  Check,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Create your free account and get access to your personal job tracking dashboard. Your job search journey starts here.",
    color: "text-blue-400",
    iconBg: "border-blue-500/20 bg-blue-500/10",
    glow: "from-blue-500/15",
    accent: "group-hover:border-blue-500/40",
  },
  {
    number: "02",
    icon: BriefcaseBusiness,
    title: "Add Job Applications",
    description:
      "Save job opportunities with company names, positions, application dates, salary details, and important notes.",
    color: "text-purple-400",
    iconBg: "border-purple-500/20 bg-purple-500/10",
    glow: "from-purple-500/15",
    accent: "group-hover:border-purple-500/40",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Track Your Progress",
    description:
      "Update application statuses, monitor your progress, and keep your entire job search organized in one place.",
    color: "text-emerald-400",
    iconBg: "border-emerald-500/20 bg-emerald-500/10",
    glow: "from-emerald-500/15",
    accent: "group-hover:border-emerald-500/40",
  },
];

const HowItWorksSection = () => {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden scroll-mt-20 border-y border-white/[0.06] bg-slate-900/30 py-20 sm:py-24 lg:py-28"
    >
      {/* Background Effects */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[min(90%,650px)] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
            <Sparkles size={14} />
            Simple Process
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Start Managing Your Job Search
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              In 3 Easy Steps
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            No complicated setup. Just follow three simple steps to organize
            your opportunities, manage applications, and track your progress.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5 lg:gap-7">
          {/* Desktop Connecting Line */}
          <div
            className="pointer-events-none absolute left-[16.5%] right-[16.5%] top-[46px] hidden h-px bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-emerald-500/40 md:block"
            aria-hidden="true"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className={`group relative rounded-2xl border border-white/[0.08] bg-slate-950/80 p-6 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-950 ${step.accent} sm:p-7`}
              >
                {/* Card Glow */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-2xl bg-gradient-to-b ${step.glow} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  aria-hidden="true"
                />

                <div className="relative">
                  {/* Step Icon and Number */}
                  <div className="mb-7 flex items-center justify-between">
                    <div className="relative z-10 flex h-[58px] w-[58px] items-center justify-center rounded-2xl border border-white/10 bg-slate-900 shadow-lg shadow-black/20">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${step.iconBg}`}
                      >
                        <Icon size={22} className={step.color} />
                      </div>
                    </div>

                    <span className="text-5xl font-black tracking-tighter text-white/[0.08] transition-colors duration-300 group-hover:text-white/[0.15]">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Label */}
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${step.color.replace("text-", "bg-")}`}
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                      Step {step.number}
                    </span>
                  </div>

                  {/* Text */}
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-[21px]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>

                  {/* Bottom Indicator */}
                  <div className="mt-7 flex items-center gap-2 border-t border-white/[0.07] pt-5">
                    <div
                      className={`flex h-6 w-6 items-center justify-center rounded-full border ${step.iconBg}`}
                    >
                      <Check size={13} className={step.color} />
                    </div>

                    <span className="text-xs font-medium text-slate-500">
                      {index === 0
                        ? "Quick and easy setup"
                        : index === 1
                          ? "All opportunities in one place"
                          : "Stay on top of your progress"}
                    </span>
                  </div>
                </div>

                {/* Mobile Connector */}
                {index !== steps.length - 1 && (
                  <div
                    className="pointer-events-none absolute -bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center justify-center text-slate-600 md:hidden"
                    aria-hidden="true"
                  >
                    <ChevronRight size={18} className="rotate-90" />
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div className="mt-12 text-center sm:mt-14">
          <p className="text-sm text-slate-500">
            Your next opportunity starts with better organization.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
