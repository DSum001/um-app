import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFunMode } from '../../hooks/useFunMode';
import { konamiConfettiShower } from './ClickConfetti';
import { AchievementToast } from './AchievementToast';

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'KeyB',
  'KeyA',
] as const;

const TAP_THRESHOLD = 5;
const TAP_WINDOW_MS = 1500;

export function KonamiCode() {
  const { funMode } = useFunMode();
  const { t } = useTranslation();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!funMode) return;

    const trigger = () => {
      konamiConfettiShower();
      setToast(t('funMode.konamiToast'));
    };

    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const expected = SEQUENCE[pos];
      if (e.code === expected) {
        pos += 1;
        if (pos === SEQUENCE.length) {
          pos = 0;
          trigger();
        }
      } else {
        pos = e.code === SEQUENCE[0] ? 1 : 0;
      }
    };

    let taps = 0;
    let tapTimer: number | undefined;
    const onPointer = (e: Event) => {
      const target = e.target as Element | null;
      if (!target?.closest('[data-easter-egg="logo"]')) return;
      taps += 1;
      window.clearTimeout(tapTimer);
      tapTimer = window.setTimeout(() => {
        taps = 0;
      }, TAP_WINDOW_MS);
      if (taps >= TAP_THRESHOLD) {
        taps = 0;
        window.clearTimeout(tapTimer);
        trigger();
      }
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerup', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerup', onPointer);
      window.clearTimeout(tapTimer);
    };
  }, [funMode, t]);

  return <AchievementToast message={toast} onDone={() => setToast(null)} />;
}
