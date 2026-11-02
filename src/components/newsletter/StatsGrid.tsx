import type { StatItem } from "../../types/newsletter";

interface StatsGridProps {
  stats: StatItem[];
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="mb-5 grid grid-cols-2 gap-2.5 sm:mb-8 sm:gap-3 lg:grid-cols-4 lg:gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="app-card p-3 sm:p-5">
          <div className="mb-3 flex items-start justify-between gap-1.5 sm:mb-4 sm:gap-2">
            <div className="rounded-lg bg-orange-50 p-2 text-orange-600 dark:bg-orange-950/40 dark:text-orange-300 sm:p-2.5">
              <stat.icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <span className="rounded-full bg-green-50 px-1.5 py-0.5 text-[10px] font-semibold text-green-700 dark:bg-green-950/40 dark:text-green-300 sm:px-2 sm:py-1 sm:text-[11px]">
              {stat.change}
            </span>
          </div>
          <div className="text-xl font-bold tracking-tight text-ink sm:text-3xl">
            {stat.value}
          </div>
          <div className="mt-1 text-xs text-ink-secondary sm:text-sm">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
