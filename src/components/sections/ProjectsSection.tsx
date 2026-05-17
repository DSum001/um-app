import { useTranslation } from 'react-i18next';
import { useInView } from '../../hooks/useInView';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { projects } from '../../data/projects';
import type { ProjectAccent } from '../../types/project';

const accentMap: Record<
  ProjectAccent,
  { gradient: string; glow: string }
> = {
  purple: {
    gradient: 'from-violet-600/40 via-purple-500/20 to-fuchsia-600/30',
    glow: 'bg-violet-500/30',
  },
  cyan: {
    gradient: 'from-sky-500/40 via-cyan-400/20 to-blue-600/30',
    glow: 'bg-sky-500/30',
  },
  emerald: {
    gradient: 'from-emerald-600/40 via-green-400/20 to-teal-600/30',
    glow: 'bg-emerald-500/30',
  },
};

export function ProjectsSection() {
  const { t } = useTranslation();
  const [ref, inView] = useInView();

  return (
    <section ref={ref} id="projects" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className={inView ? 'animate-fade-up' : 'opacity-0'}>
          <SectionHeader
            index={4}
            eyebrow={t('projects.eyebrow')}
            title={t('projects.title')}
            description={t('projects.description')}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const ac = accentMap[project.accent];
            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-bg-elev transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
                style={
                  inView ? { animationDelay: `${150 + i * 120}ms` } : undefined
                }
              >
                <div
                  className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${ac.gradient}`}
                >
                  <div className="absolute top-3 left-3 flex gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                  </div>
                  <div
                    aria-hidden="true"
                    className={`absolute h-24 w-24 rounded-full blur-2xl ${ac.glow}`}
                  />
                  <span className="relative text-5xl drop-shadow-lg">
                    {project.icon}
                  </span>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)',
                      backgroundSize: '32px 32px',
                    }}
                  />
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="font-semibold text-text-strong">
                    {project.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li key={tag}>
                        <Badge>{tag}</Badge>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-1 flex gap-4 border-t border-border pt-3 text-sm">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        className="font-medium text-muted transition hover:text-accent"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub →
                      </a>
                    )}
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        className="font-medium text-muted transition hover:text-[color:var(--color-accent-2)]"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live →
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
