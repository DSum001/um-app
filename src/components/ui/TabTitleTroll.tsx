import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useFunMode } from '../../hooks/useFunMode';

export function TabTitleTroll() {
  const { funMode } = useFunMode();
  const { t, i18n } = useTranslation();
  const originalRef = useRef<string>(document.title);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!funMode) return;

    originalRef.current = document.title;
    const phrases = (
      t('funMode.tabTroll', {
        returnObjects: true,
        defaultValue: [],
      }) as string[]
    ).filter(Boolean);

    if (phrases.length === 0) return;

    const onVisibility = () => {
      if (document.hidden) {
        let i = 0;
        document.title = phrases[0] ?? originalRef.current;
        intervalRef.current = window.setInterval(() => {
          i = (i + 1) % phrases.length;
          document.title = phrases[i] ?? originalRef.current;
        }, 1800);
      } else {
        if (intervalRef.current) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        document.title = originalRef.current;
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      document.title = originalRef.current;
    };
  }, [funMode, t, i18n.language]);

  return null;
}
