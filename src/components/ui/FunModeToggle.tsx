import { useTranslation } from 'react-i18next';
import { useFunMode } from '../../hooks/useFunMode';

export function FunModeToggle() {
  const { funMode, toggleFunMode } = useFunMode();
  const { t } = useTranslation();
  const label = t('funMode.toggle');

  return (
    <button
      type="button"
      onClick={toggleFunMode}
      aria-pressed={funMode}
      aria-label={label}
      title={label}
      className={
        'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition ' +
        (funMode
          ? 'border-transparent bg-gradient-to-r from-fuchsia-500 via-amber-400 to-sky-400 text-bg shadow-md shadow-fuchsia-500/30 hover:-translate-y-0.5'
          : 'border-border bg-bg-elev/70 text-muted hover:text-text-strong')
      }
    >
      <span aria-hidden="true">{funMode ? '🎉' : '✨'}</span>
      <span className="hidden sm:inline">{funMode ? 'FUN' : 'Fun?'}</span>
    </button>
  );
}
