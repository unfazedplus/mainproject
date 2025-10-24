import { Hero } from './Hero';
import { Footer } from '../Footer';
import ThemeWrapper from '../ThemeWrapper';
import '../../styles/tailwindcss.css';

export function LandingView() {
  return (
    <ThemeWrapper>
      <div className="min-h-screen flex flex-col">
        <Hero />
        <Footer />
      </div>
    </ThemeWrapper>
  );
}