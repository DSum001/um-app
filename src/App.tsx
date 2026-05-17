import { HomePage } from './pages/HomePage';
import { FunModeProvider, useFunMode } from './hooks/useFunMode';
import { CursorTagger } from './components/ui/CursorTagger';
import { ClickConfetti } from './components/ui/ClickConfetti';
import { StickyNote } from './components/ui/StickyNote';
import { TabTitleTroll } from './components/ui/TabTitleTroll';
import { KonamiCode } from './components/ui/KonamiCode';
import { FunModeWelcome } from './components/ui/FunModeWelcome';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';

function FunRibbon() {
  const { funMode } = useFunMode();
  if (!funMode) return null;
  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-1 bg-[linear-gradient(90deg,#a855f7,#e879f9,#fbbf24,#38bdf8,#a855f7)] bg-[length:300%_100%] animate-fun-ribbon"
    />
  );
}

function App() {
  return (
    <FunModeProvider>
      <FunRibbon />
      <HomePage />
      <CursorTagger />
      <ClickConfetti />
      <StickyNote />
      <TabTitleTroll />
      <KonamiCode />
      <FunModeWelcome />
      <SpeedInsights />
      <Analytics />
    </FunModeProvider>
  );
}

export default App;
