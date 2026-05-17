import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFunMode } from '../../hooks/useFunMode';
import { AchievementToast } from './AchievementToast';

export function FunModeWelcome() {
  const { funMode } = useFunMode();
  const { t } = useTranslation();
  const prev = useRef(funMode);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!prev.current && funMode) {
      setToast(t('funMode.welcomeToast'));
    }
    prev.current = funMode;
  }, [funMode, t]);

  return <AchievementToast message={toast} onDone={() => setToast(null)} />;
}
