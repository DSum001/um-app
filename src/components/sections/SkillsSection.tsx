import { useTranslation } from 'react-i18next';
import { useInView } from '../../hooks/useInView';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { SpotlightCard } from '../ui/SpotlightCard';
import { skillGroups } from '../../data/skills';
import type { SkillCategory } from '../../types/skill';

const categoryIcons: Record<SkillCategory, string> = {
  Frontend: '🎨',
  Backend: '⚙️',
  Database: '🗄️',
  Tools: '🧰',
  'Programming Languages': '💻',
};

export function SkillsSection() {
  const { t } = useTranslation();
  const [ref, inView] = useInView();

  return (
    <section ref={ref} id="skills" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className={inView ? 'animate-fade-up' : 'opacity-0'}>
          <SectionHeader
            index={3}
            eyebrow={t('skills.eyebrow')}
            title={t('skills.title')}
            description={t('skills.description')}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <SpotlightCard
              key={group.category}
              as="article"
              className={`group rounded-2xl border border-border bg-bg-elev p-6 transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={inView ? { animationDelay: `${150 + i * 100}ms` } : undefined}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="mb-4 flex items-center gap-2">
                <span aria-hidden="true" className="text-xl">
                  {categoryIcons[group.category]}
                </span>
                <h3 className="text-base font-semibold text-text-strong">
                  {group.category}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={`${group.category}-${skill.name}`}>
                    <Badge>
                      {skill.name}
                      {skill.note && (
                        <span className="ml-1.5 text-xs text-muted">
                          ({skill.note})
                        </span>
                      )}
                    </Badge>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
