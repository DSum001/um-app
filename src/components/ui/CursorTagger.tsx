import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFunMode } from '../../hooks/useFunMode';

const PHRASE_INTERVAL_MS = 3400;
const TYPE_SPEED_MS = 45;
const ERASE_SPEED_MS = 22;

function isCoarsePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: coarse)').matches;
}

export function CursorTagger() {
  const { funMode } = useFunMode();
  const { t, i18n } = useTranslation();
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const [typed, setTyped] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);

  const phrases = (
    t('funMode.phrases', { returnObjects: true, defaultValue: [] }) as string[]
  ).filter(Boolean);

  useEffect(() => {
    if (!funMode || phrases.length === 0) return;
    if (isCoarsePointer()) return;

    const el = bubbleRef.current;
    if (!el) return;

    let rafId = 0;
    let nextX = window.innerWidth / 2;
    let nextY = window.innerHeight / 2;
    let curX = nextX;
    let curY = nextY;

    el.style.opacity = '0';

    const onMove = (e: PointerEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      el.style.opacity = '1';
    };

    const onLeave = () => {
      el.style.opacity = '0';
    };

    const tick = () => {
      curX += (nextX - curX) * 0.18;
      curY += (nextY - curY) * 0.18;
      el.style.transform = `translate3d(${curX + 18}px, ${curY + 18}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [funMode, phrases.length]);

  useEffect(() => {
    if (!funMode || phrases.length === 0) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const target = phrases[phraseIdx % phrases.length] ?? '';

    const type = (i: number) => {
      if (cancelled) return;
      setTyped(target.slice(0, i));
      if (i < target.length) {
        timer = setTimeout(() => type(i + 1), TYPE_SPEED_MS);
      } else {
        timer = setTimeout(erase, PHRASE_INTERVAL_MS);
      }
    };

    const erase = () => {
      if (cancelled) return;
      let i = target.length;
      const step = () => {
        if (cancelled) return;
        i -= 1;
        setTyped(target.slice(0, Math.max(0, i)));
        if (i > 0) {
          timer = setTimeout(step, ERASE_SPEED_MS);
        } else {
          setPhraseIdx((idx) => (idx + 1) % phrases.length);
        }
      };
      step();
    };

    type(0);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [funMode, phraseIdx, phrases, i18n.language]);

  useEffect(() => {
    setPhraseIdx(0);
    setTyped('');
  }, [i18n.language, funMode]);

  if (!funMode) return null;

  return (
    <div
      ref={bubbleRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden rounded-2xl border border-fuchsia-400/60 bg-bg-elev/95 px-3 py-1.5 font-mono text-xs text-text-strong shadow-lg shadow-fuchsia-500/30 backdrop-blur transition-opacity duration-200 sm:block"
      style={{ willChange: 'transform, opacity' }}
    >
      <span>{typed}</span>
      <span className="ml-0.5 inline-block h-3 w-[2px] translate-y-0.5 animate-pulse bg-fuchsia-400 align-middle" />
    </div>
  );
}
