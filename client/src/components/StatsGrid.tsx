import {
  BriefcaseBusiness,
  Send,
  CalendarCheck,
  Trophy,
  ArrowUpRight,
} from "lucide-react";

interface StatsGridProps {
  total: number;
  applied: number;
  interviewing: number;
  offers: number;
}

const StatsGrid = ({
  total,
  applied,
  interviewing,
  offers,
}: StatsGridProps) => {
  const stats = [
    {
      title: "Total Applications",
      value: total,
      description: "All tracked opportunities",
      icon: BriefcaseBusiness,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/15",
      glow: "from-blue-500/[0.08]",
    },
    {
      title: "Applied",
      value: applied,
      description: "Applications submitted",
      icon: Send,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/15",
      glow: "from-purple-500/[0.08]",
    },
    {
      title: "Interviewing",
      value: interviewing,
      description: "Active interview processes",
      icon: CalendarCheck,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/15",
      glow: "from-amber-500/[0.08]",
    },
    {
      title: "Offers",
      value: offers,
      description: "Offers received",
      icon: Trophy,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/15",
      glow: "from-emerald-500/[0.08]",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className={`group relative overflow-hidden rounded-2xl border ${stat.border} bg-gradient-to-br ${stat.glow} to-slate-900 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-xl hover:shadow-black/20`}
          >
            {/* Decorative Circle */}
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/[0.02] transition-transform duration-500 group-hover:scale-125" />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">
                  {stat.title}
                </p>

                <h3 className="mt-4 text-3xl font-bold tracking-tight text-white">
                  {stat.value}
                </h3>
              </div>

              <div
                className={`rounded-xl border border-white/[0.05] p-3 ${stat.bg} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>

            <div className="relative mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3">
              <p className="text-xs text-slate-500">{stat.description}</p>

              <ArrowUpRight
                size={15}
                className={`${stat.color} opacity-50 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsGrid;
