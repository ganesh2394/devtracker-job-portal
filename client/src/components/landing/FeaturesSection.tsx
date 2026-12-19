import {
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Filter,
  CalendarDays,
  Bell,
  ShieldCheck,
  Search,
  ClipboardList,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: BriefcaseBusiness,
    title: "Job Application Tracking",
    description:
      "Manage all your job applications in one place. Keep every opportunity organized and easy to access.",
    color: "text-blue-400",
    iconBg: "bg-blue-500/10 border-blue-500/20",
    glow: "from-blue-500/10",
    accent: "group-hover:text-blue-300",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Progress Overview",
    description:
      "Understand your job search progress with clear statistics and an overview of your applications.",
    color: "text-emerald-400",
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    glow: "from-emerald-500/10",
    accent: "group-hover:text-emerald-300",
  },
  {
    icon: Filter,
    title: "Smart Filters",
    description:
      "Filter applications by company, job title, application status, and work mode in seconds.",
    color: "text-purple-400",
    iconBg: "bg-purple-500/10 border-purple-500/20",
    glow: "from-purple-500/10",
    accent: "group-hover:text-purple-300",
  },
  {
    icon: CalendarDays,
    title: "Application Dates",
    description:
      "Keep application dates and important deadlines organized so you never lose track.",
    color: "text-amber-400",
    iconBg: "bg-amber-500/10 border-amber-500/20",
    glow: "from-amber-500/10",
    accent: "group-hover:text-amber-300",
  },
  {
    icon: Search,
    title: "Quick Search",
    description:
      "Find any saved application quickly without manually browsing through your records.",
    color: "text-cyan-400",
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    glow: "from-cyan-500/10",
    accent: "group-hover:text-cyan-300",
  },
  {
    icon: ClipboardList,
    title: "Detailed Job Records",
    description:
      "Save company details, job links, salary information, employment type, and personal notes.",
    color: "text-pink-400",
    iconBg: "bg-pink-500/10 border-pink-500/20",
    glow: "from-pink-500/10",
    accent: "group-hover:text-pink-300",
  },
  {
    icon: ShieldCheck,
    title: "Private & Secure",
    description:
      "Your personal job application records are accessible through your authenticated account.",
    color: "text-indigo-400",
    iconBg: "bg-indigo-500/10 border-indigo-500/20",
    glow: "from-indigo-500/10",
    accent: "group-hover:text-indigo-300",
  },
  {
    icon: Bell,
    title: "Stay Organized",
    description:
      "Keep important job information together and make it easier to plan your next follow-up.",
    color: "text-rose-400",
    iconBg: "bg-rose-500/10 border-rose-500/20",
    glow: "from-rose-500/10",
    accent: "group-hover:text-rose-300",
  },
];

const FeaturesSection = () => {
  return (
    <section
      id="features"
      className="relative isolate overflow-hidden scroll-mt-20 bg-slate-950 py-20 sm:py-24 lg:py-28"
    >
      {/* Background Effects */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-80 w-[min(90%,700px)] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute bottom-0 right-0 -z-10 h-72 w-72 rounded-full bg-indigo-600/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
            <Sparkles size={14} />
            Powerful Features
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Everything to Manage
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Your Job Search
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Your job search deserves more than scattered spreadsheets and
            forgotten notes. DevTracker brings your opportunities, progress, and
            application details together in one place.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className={`group relative flex min-h-[230px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.16] hover:bg-slate-900/90 hover:shadow-xl hover:shadow-black/20 sm:min-h-[245px] ${feature.accent}`}
              >
                {/* Card Glow */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${feature.glow} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  aria-hidden="true"
                />

                <div className="relative flex flex-1 flex-col">
                  {/* Icon and Number */}
                  <div className="mb-6 flex items-center justify-between">
                    <div
                      className={`inline-flex rounded-xl border p-3 transition-transform duration-300 group-hover:scale-110 ${feature.iconBg}`}
                    >
                      <Icon size={22} className={feature.color} />
                    </div>

                    <span className="text-xs font-medium tracking-widest text-slate-600">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="flex items-center justify-between gap-2 text-base font-bold tracking-tight text-white sm:text-lg">
                    {feature.title}
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-slate-600 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div className="mt-12 text-center sm:mt-14">
          <p className="text-sm text-slate-500">
            Everything you need to stay organized and focused on your next
            opportunity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
