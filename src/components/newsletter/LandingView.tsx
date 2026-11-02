import { Hero } from './Hero';
import { Footer } from '../Footer';
import ThemeWrapper from '../ThemeWrapper';
import type { PlatformStats } from '../../types/newsletter';
import '../../styles/tailwindcss.css';

interface LandingViewProps {
  stats: PlatformStats;
}

export function LandingView({ stats }: LandingViewProps) {
  return (
    <ThemeWrapper>
      <div className="min-h-screen flex flex-col">
        <Hero stats={stats} />
        <Footer />
      </div>
    </ThemeWrapper>
  );
}
