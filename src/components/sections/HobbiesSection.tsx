import { useTranslation } from 'react-i18next';
import { useInView } from '../../hooks/useInView';
import { useFunMode } from '../../hooks/useFunMode';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';
import { spawnEmojiRain } from '../ui/ClickConfetti';

const hobbyKeys = [
  'music',
  'movies',
  'cooking',
  'gaming',
  'reading',
  'walking',
  'photography',
  'travel',
  'fitness',
  'cafes',
] as const;

type HobbyKey = (typeof hobbyKeys)[number];

const hobbyIcons: Record<HobbyKey, string> = {
  music: '🎧',
  movies: '🎬',
  cooking: '🍳',
  gaming: '🎮',
  reading: '📚',
  walking: '🚶',
  photography: '📸',
  travel: '🧳',
  fitness: '💪',
  cafes: '☕',
};

export function HobbiesSection() {
  const { t } = useTranslation();
  const { funMode } = useFunMode();
  const [ref, inView] = useInView();

  return (
    <section ref={ref} id="hobbies" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className={inView ? 'animate-fade-up' : 'opacity-0'}>
          <SectionHeader
            index={2}
            eyebrow={t('hobbies.eyebrow')}
            title={t('hobbies.title')}
            description={t('hobbies.description')}
          />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {hobbyKeys.map((key, i) => (
            <SpotlightCard
              key={key}
              as="li"
              onClick={() => funMode && spawnEmojiRain(hobbyIcons[key])}
              className={`group cursor-pointer rounded-2xl border border-border bg-bg-elev/80 p-5 transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={inView ? { animationDelay: `${150 + i * 70}ms` } : undefined}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-accent/10 blur-2xl transition duration-300 group-hover:scale-125 group-hover:bg-accent/20"
              />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-bg text-2xl shadow-sm shadow-black/10 transition group-hover:rotate-3 group-hover:border-accent/50">
                  <span aria-hidden="true">{hobbyIcons[key]}</span>
                </div>
                <h3 className="text-sm font-semibold text-text-strong">
                  {t(`hobbies.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t(`hobbies.items.${key}.description`)}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </ul>
      </Container>
    </section>
  );
}
