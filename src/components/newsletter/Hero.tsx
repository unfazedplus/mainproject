import { ArrowRight, MessageCircle, TrendingUp, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Newsletter, PlatformStats } from '../../types/newsletter';
import { formatMetric } from '../../utils/statistics';
import { Logo } from '../Logo';

interface HeroProps {
  stats: PlatformStats;
  latestNewsletter: Newsletter | null;
  isLoadingLatest: boolean;
  isSignedIn: boolean;
}

function getAuthorInitials(author: string): string {
  return author
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0]?.toUpperCase())
    .join('') || 'SN';
}

export function Hero({ stats, latestNewsletter, isLoadingLatest, isSignedIn }: HeroProps) {
  const navigate = useNavigate();
  const latestImage = latestNewsletter?.images?.find(Boolean)
    || (latestNewsletter?.image && !latestNewsletter.image.includes('/api/placeholder')
      ? latestNewsletter.image
      : null);
  const metrics = [
    { icon: Users, value: formatMetric(stats.activeStaff), label: 'Staff members' },
    { icon: MessageCircle, value: formatMetric(stats.publishedPosts), label: 'Posts shared' },
    { icon: TrendingUp, value: `${stats.engagementRate}%`, label: 'Engagement' },
  ];
  const openLatestNewsletter = () => {
    if (!latestNewsletter) return;
    navigate(isSignedIn ? `/article/${latestNewsletter.id}` : '/login');
  };

  return (
    <section className="flex flex-1 flex-col bg-surface-secondary">
      <nav className="border-b border-line bg-surface/90 backdrop-blur-xl">
        <div className="app-container flex min-h-[3.25rem] items-center justify-between gap-3 py-1 sm:min-h-14">
          <div className="flex items-center gap-3">
            <Logo className="h-7 w-auto sm:h-8" />
            <span className="hidden text-sm font-semibold text-ink sm:inline">Staff Newsletter</span>
          </div>
          <button onClick={() => navigate('/login')} className="btn-secondary header-control px-3.5">
            Sign in
          </button>
        </div>
      </nav>

      <div className="app-container grid flex-1 items-center gap-8 py-8 sm:gap-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="max-w-2xl text-center lg:text-left">
          <div className="mb-4 inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300 sm:mb-5 sm:px-3 sm:py-1.5 sm:text-sm">
            Your workplace, in one place
          </div>
          <h1 className="text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-ink sm:text-5xl lg:text-6xl">
            Company updates that people actually read.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-ink-secondary sm:mt-6 sm:text-lg sm:leading-7 lg:mx-0">
            Share important news, celebrate team wins, collect feedback, and keep everyone aligned through a simple internal newsletter hub.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-2.5 sm:mt-8 sm:flex-row sm:gap-3 lg:justify-start">
            <button onClick={() => navigate('/signup')} className="btn-primary px-5 py-2.5 text-sm sm:px-6 sm:py-3 sm:text-base">
              Create an account
              <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={() => navigate('/login')} className="btn-secondary px-5 py-2.5 text-sm sm:px-6 sm:py-3 sm:text-base">
              Open newsletter
            </button>
          </div>

          <div className="mt-7 grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-surface p-3 shadow-custom sm:mt-10 sm:rounded-2xl sm:p-5">
            {metrics.map(({ icon: Icon, value, label }) => (
              <div key={label} className="px-2 text-center sm:px-4">
                <Icon className="mx-auto mb-1.5 h-3.5 w-3.5 text-orange-500 sm:mb-2 sm:h-4 sm:w-4" />
                <p className="text-lg font-bold text-ink sm:text-2xl">{value}</p>
                <p className="mt-1 text-[11px] leading-4 text-ink-muted sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-6 rounded-[2rem] bg-orange-100/70 blur-3xl dark:bg-orange-950/20" />
          <div className="app-card relative overflow-hidden p-3 sm:p-6">
            <div className="mb-3 flex items-center justify-between border-b border-line pb-3 sm:mb-5 sm:pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-600">Latest update</p>
                <p className="mt-1 text-sm text-ink-muted">Company newsroom</p>
              </div>
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950/40 dark:text-green-300">Live</span>
            </div>

            {isLoadingLatest ? (
              <div className="animate-pulse rounded-xl border border-line bg-surface-secondary p-3 sm:p-5" aria-label="Loading latest newsletter">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-surface-tertiary" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-28 rounded bg-surface-tertiary" />
                    <div className="h-3 w-40 rounded bg-surface-tertiary" />
                  </div>
                </div>
                <div className="mt-5 h-6 w-4/5 rounded bg-surface-tertiary" />
                <div className="mt-3 h-4 w-full rounded bg-surface-tertiary" />
                <div className="mt-2 h-4 w-3/4 rounded bg-surface-tertiary" />
              </div>
            ) : latestNewsletter ? (
              <button
                type="button"
                onClick={openLatestNewsletter}
                className="w-full overflow-hidden rounded-xl border border-line bg-surface-secondary text-left transition hover:border-orange-300 hover:shadow-custom focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
                aria-label={`Open latest newsletter: ${latestNewsletter.title}`}
              >
                {latestImage && (
                  <img
                    src={latestImage}
                    alt=""
                    className="h-32 w-full border-b border-line object-cover sm:h-40"
                  />
                )}
                <div className="p-3 sm:p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                      {getAuthorInitials(latestNewsletter.author)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{latestNewsletter.author}</p>
                      <p className="truncate text-xs text-ink-muted">
                        {latestNewsletter.role || latestNewsletter.category} · {latestNewsletter.date}
                      </p>
                    </div>
                  </div>
                  <h2 className="mt-4 line-clamp-2 text-lg font-bold tracking-tight text-ink sm:mt-5 sm:text-2xl">
                    {latestNewsletter.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-ink-secondary">
                    {latestNewsletter.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                    {(latestNewsletter.tags.length > 0 ? latestNewsletter.tags.slice(0, 3) : [latestNewsletter.category]).map((tag) => (
                      <span key={tag} className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-secondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600">
                    {isSignedIn ? 'Read latest update' : 'Sign in to read'}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ) : (
              <div className="rounded-xl border border-dashed border-line bg-surface-secondary p-6 text-center sm:p-8">
                <p className="font-semibold text-ink">No updates published yet</p>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">
                  The latest company newsletter will appear here once it is published.
                </p>
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-line p-3 sm:p-4">
                <p className="text-xs font-medium text-ink-muted">Team discussions</p>
                <p className="mt-1.5 text-xl font-bold text-ink sm:mt-2 sm:text-2xl">{formatMetric(stats.discussions)}</p>
              </div>
              <div className="rounded-xl border border-line p-3 sm:p-4">
                <p className="text-xs font-medium text-ink-muted">Newsletter views</p>
                <p className="mt-1.5 text-xl font-bold text-ink sm:mt-2 sm:text-2xl">{formatMetric(stats.newsletterViews)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
