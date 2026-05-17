import { useEffect, useRef, useState } from 'react';

interface AchievementToastProps {
  message: string | null;
  onDone: () => void;
  durationMs?: number;
}

export function AchievementToast({
  message,
  onDone,
  durationMs = 3200,
}: AchievementToastProps) {
  const [visible, setVisible] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!message) return;
    const t0 = window.setTimeout(() => setVisible(true), 0);
    const t1 = window.setTimeout(() => setVisible(false), durationMs - 300);
    const t2 = window.setTimeout(() => onDoneRef.current(), durationMs);
    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [message, durationMs]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed top-24 right-4 left-4 z-[60] rounded-xl border border-fuchsia-400/60 bg-bg-elev/95 px-4 py-2.5 text-center text-sm font-semibold text-text-strong shadow-2xl shadow-fuchsia-500/30 backdrop-blur transition-all duration-300 sm:left-1/2 sm:right-auto sm:top-20 sm:-translate-x-1/2 ${
        visible
          ? 'translate-y-0 opacity-100'
          : '-translate-y-3 opacity-0'
      }`}
    >
      <span className="mr-2" aria-hidden="true">🏆</span>
      {message}
    </div>
  );
}
