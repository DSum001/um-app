import { useTranslation } from 'react-i18next';
import { useInView } from '../../hooks/useInView';
import { useFunMode } from '../../hooks/useFunMode';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';
import { FlipCard } from '../ui/FlipCard';

const highlightKeys = ['creative', 'fullstack', 'clean', 'learning'] as const;
type HighlightKey = (typeof highlightKeys)[number];

const highlightIcons: Record<HighlightKey, string> = {
  creative: '✨',
  fullstack: '🧩',
  clean: '🧼',
  learning: '🚀',
};

const flipEmoji: Record<HighlightKey, string> = {
  creative: '🤹',
  fullstack: '🥪',
  clean: '🛁',
  learning: '🤓',
};

export function AboutSection() {
  const { t } = useTranslation();
  const { funMode } = useFunMode();
  const [ref, inView] = useInView();

  return (
    <section ref={ref} id="about" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className={inView ? 'animate-fade-up' : 'opacity-0'}>
          <SectionHeader
            index={1}
            eyebrow={t('about.eyebrow')}
            title={t('about.title')}
            description={t('about.description')}
          />
        </div>

        <article
          className={`group relative overflow-hidden rounded-2xl border border-border bg-bg-elev p-6 leading-relaxed transition hover:border-accent/50 ${inView ? 'animate-fade-up [animation-delay:150ms]' : 'opacity-0'} ${funMode ? 'hover:rotate-[0.4deg]' : ''}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
          />
          <p className="text-base text-text sm:text-lg">
            {funMode ? t('about.introFun') : t('about.intro')}
          </p>
        </article>

        {funMode && (
          <p className="mt-3 text-center text-xs text-muted">
            {t('funMode.flipHint')}
          </p>
        )}

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlightKeys.map((key, i) => {
            const animClass = inView ? 'animate-fade-up' : 'opacity-0';
            const delayStyle = inView
              ? { animationDelay: `${390 + i * 120}ms` }
              : undefined;

            if (funMode) {
              return (
                <li
                  key={key}
                  className={`${animClass} h-44`}
                  style={delayStyle}
                >
                  <FlipCard
                    ariaLabel={t(`about.highlights.${key}.title`)}
                    className="h-full w-full"
                    front={
                      <div className="flex h-full flex-col rounded-xl border border-border bg-bg-elev/70 p-5 transition hover:-rotate-1 hover:border-accent/60 hover:shadow-lg hover:shadow-accent/20">
                        <div className="mb-2 text-2xl" aria-hidden="true">
                          {highlightIcons[key]}
                        </div>
                        <h4 className="text-sm font-semibold text-text-strong">
                          {t(`about.highlights.${key}.title`)}
                        </h4>
                        <p className="mt-1 text-sm text-muted">
                          {t(`about.highlights.${key}.description`)}
                        </p>
                        <span className="mt-auto text-[10px] uppercase tracking-widest text-accent/80">
                          {t('funMode.flipCta')}
                        </span>
                      </div>
                    }
                    back={
                      <div className="flex h-full flex-col items-start justify-center rounded-xl border border-fuchsia-400/60 bg-gradient-to-br from-fuchsia-500/15 via-bg-elev to-sky-400/15 p-5">
                        <div className="mb-2 text-2xl" aria-hidden="true">
                          {flipEmoji[key]}
                        </div>
                        <p className="text-sm font-medium text-text-strong">
                          {t(`about.highlights.${key}.back`)}
                        </p>
                      </div>
                    }
                  />
                </li>
              );
            }

            return (
              <SpotlightCard
                key={key}
                as="li"
                className={`group rounded-xl border border-border bg-bg-elev/70 p-5 transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 ${animClass}`}
                style={delayStyle}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                />
                <div className="mb-2 text-2xl" aria-hidden="true">
                  {highlightIcons[key]}
                </div>
                <h4 className="text-sm font-semibold text-text-strong">
                  {t(`about.highlights.${key}.title`)}
                </h4>
                <p className="mt-1 text-sm text-muted">
                  {t(`about.highlights.${key}.description`)}
                </p>
              </SpotlightCard>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
