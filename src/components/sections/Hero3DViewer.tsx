import { Component, lazy, Suspense } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { SPLINE_SCENE_URL } from '../../constants/spline';
import { HeroCodeCard } from './HeroCodeCard';

const Spline = lazy(() => import('@splinetool/react-spline'));

const PLACEHOLDER_PATTERNS = ['XXXX', 'YOUR_', 'example'];

function isValidSplineUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (!trimmed.endsWith('.splinecode')) return false;
  if (PLACEHOLDER_PATTERNS.some((p) => trimmed.includes(p))) return false;
  return true;
}

const floatingBadges = [
  { label: 'React', className: 'top-2 -left-3 sm:-left-6' },
  { label: 'TypeScript', className: 'top-10 -right-3 sm:-right-6' },
  { label: 'NestJS', className: 'bottom-16 -left-4 sm:-left-8' },
  { label: 'MongoDB', className: 'bottom-4 right-4 sm:right-6' },
  { label: 'Docker', className: '-bottom-3 left-1/2 -translate-x-1/2' },
];

export function Hero3DViewer() {
  const showScene = isValidSplineUrl(SPLINE_SCENE_URL);

  return (
    <div className="relative mx-auto w-full max-w-[19rem] min-[420px]:max-w-md lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-accent/30 via-[color:var(--color-accent-mid)]/10 to-[color:var(--color-accent-2)]/30 opacity-60 blur-2xl"
      />

      {showScene ? (
        <SplineErrorBoundary fallback={<HeroCodeCard />}>
          <SplineFrame />
        </SplineErrorBoundary>
      ) : (
        <HeroCodeCard />
      )}

      <ul aria-hidden="true" className="pointer-events-none hidden min-[420px]:block">
        {floatingBadges.map((b) => (
          <li
            key={b.label}
            className={`absolute ${b.className} rounded-full border border-border bg-bg-elev/95 px-3 py-1 text-xs font-medium text-text-strong shadow-lg shadow-black/40 backdrop-blur`}
          >
            {b.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SplineFrame() {
  return (
    <div
      role="img"
      aria-label="Interactive 3D scene"
      className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-bg-elev via-bg to-bg-elev shadow-2xl shadow-black/40"
    >
      <Suspense fallback={<SplineLoading />}>
        <Spline scene={SPLINE_SCENE_URL} />
      </Suspense>
    </div>
  );
}

function SplineLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-border border-t-accent"
        aria-hidden="true"
      />
      <span className="sr-only">Loading 3D scene…</span>
    </div>
  );
}

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.warn('[Hero3DViewer] Spline failed to load:', error, info);
  }

  render(): ReactNode {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
