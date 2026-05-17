import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '../../i18n';

const labels: Record<SupportedLanguage, string> = {
  en: 'EN',
  th: 'TH',
};

export function LanguageToggle() {
  const { i18n, t } = useTranslation();
  const current = (
    SUPPORTED_LANGUAGES.includes(i18n.resolvedLanguage as SupportedLanguage)
      ? i18n.resolvedLanguage
      : 'en'
  ) as SupportedLanguage;

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className="inline-flex items-center rounded-full border border-border bg-bg-elev/70 p-0.5 text-xs font-semibold"
    >
      {SUPPORTED_LANGUAGES.map((lng) => {
        const active = current === lng;
        return (
          <button
            key={lng}
            type="button"
            onClick={() => void i18n.changeLanguage(lng)}
            aria-pressed={active}
            aria-label={t(`language.${lng === 'en' ? 'english' : 'thai'}`)}
            className={
              'rounded-full px-2.5 py-1 transition ' +
              (active
                ? 'bg-accent text-white shadow-sm shadow-accent/30'
                : 'text-muted hover:text-text-strong')
            }
          >
            {labels[lng]}
          </button>
        );
      })}
    </div>
  );
}
