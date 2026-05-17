import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFunMode } from '../../hooks/useFunMode';

const ROTATE_MS = 4200;

export function StickyNote() {
  const { funMode } = useFunMode();
  const { t, i18n } = useTranslation();
  const [closed, setClosed] = useState(false);
  const [idx, setIdx] = useState(0);

  const notes = (
    t('funMode.stickyNotes', {
      returnObjects: true,
      defaultValue: [],
    }) as string[]
  ).filter(Boolean);

  useEffect(() => {
    setIdx(0);
  }, [i18n.language]);

  useEffect(() => {
    if (!funMode || closed || notes.length <= 1) return;
    const id = window.setInterval(
      () => setIdx((i) => (i + 1) % notes.length),
      ROTATE_MS,
    );
    return () => window.clearInterval(id);
  }, [funMode, closed, notes.length]);

  if (!funMode || closed || notes.length === 0) return null;

  return (
    <div
      role="complementary"
      aria-label="Fun note"
      className="fixed bottom-4 right-4 z-40 hidden w-56 -rotate-3 select-none rounded-md border border-amber-300/70 bg-gradient-to-br from-amber-200 to-amber-300 p-3 text-amber-950 shadow-xl shadow-black/40 sm:block"
    >
      <span
        aria-hidden="true"
        className="absolute -top-2 left-1/2 h-3 w-16 -translate-x-1/2 rounded-sm bg-white/60 shadow-sm"
      />
      <button
        type="button"
        onClick={() => setClosed(true)}
        aria-label="Close note"
        className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-amber-950/80 text-[10px] text-amber-100 transition hover:bg-amber-950"
      >
        ×
      </button>
      <p
        key={idx}
        className="animate-fade-in font-mono text-xs leading-snug"
        style={{ fontFamily: "'Caveat', 'Patrick Hand', cursive, sans-serif" }}
      >
        📌 {notes[idx]}
      </p>
    </div>
  );
}
