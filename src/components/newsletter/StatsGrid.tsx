import type { StatItem } from "../../types/newsletter";

interface StatsGridProps {
  stats: StatItem[];
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-surface border border-line p-3 sm:p-6 rounded-lg sm:rounded-xl shadow-custom hover:shadow-lg hover:border-orange-500 transform hover:scale-105 transition-all duration-200 animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl ${
              index === 0 ? 'bg-orange-100' :
              index === 1 ? 'bg-violet-100' :
              index === 2 ? 'bg-orange-100' :
              'bg-violet-100'
            }`}>
              <stat.icon className={`w-6 h-6 ${
                index === 0 ? 'text-orange-500' :
                index === 1 ? 'text-violet-500' :
                index === 2 ? 'text-orange-500' :
                'text-violet-500'
              }`} />
            </div>
            <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">
              {stat.change}
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-ink mb-1">
            {stat.value}
          </div>
          <div className="text-sm text-ink-secondary">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
