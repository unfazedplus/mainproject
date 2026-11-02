import { Hero } from './Hero';
import { Footer } from '../Footer';
import ThemeWrapper from '../ThemeWrapper';
import type { Newsletter, PlatformStats } from '../../types/newsletter';
import '../../styles/tailwindcss.css';

interface LandingViewProps {
  stats: PlatformStats;
  latestNewsletter: Newsletter | null;
  isLoadingLatest: boolean;
  isSignedIn: boolean;
}

export function LandingView({ stats, latestNewsletter, isLoadingLatest, isSignedIn }: LandingViewProps) {
  return (
    <ThemeWrapper>
      <div className="min-h-screen flex flex-col">
        <Hero
          stats={stats}
          latestNewsletter={latestNewsletter}
          isLoadingLatest={isLoadingLatest}
          isSignedIn={isSignedIn}
        />
        <Footer />
      </div>
    </ThemeWrapper>
  );
}
