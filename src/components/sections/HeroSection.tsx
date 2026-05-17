import { useTranslation } from 'react-i18next';
import { Container } from '../ui/Container';
import { Badge } from '../ui/Badge';
import { SvgArtMark } from '../ui/SvgArtMark';
import { Hero3DViewer } from './Hero3DViewer';

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section
      id="top"
      className="relative overflow-hidden py-14 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-[90px] sm:h-[480px] sm:w-[480px] sm:blur-[120px]" />
        <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[color:var(--color-accent-2)]/15 blur-[90px] sm:h-[420px] sm:w-[420px] sm:blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            maskImage:
              'radial-gradient(ellipse at center, black 40%, transparent 75%)',
          }}
        />
      </div>

      <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="flex flex-col items-start gap-6">
          <div className="animate-fade-up">
            <Badge variant="accent">
              <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              {t('hero.badge')}
            </Badge>
          </div>

          <h1 className="animate-fade-up [animation-delay:120ms] text-3xl font-semibold tracking-tight text-text-strong min-[380px]:text-4xl sm:text-5xl lg:text-6xl">
            {t('hero.greeting')}{' '}
            <span className="bg-gradient-to-r from-accent via-[color:var(--color-accent-mid)] to-[color:var(--color-accent-2)] bg-clip-text text-transparent">
              Ummmmmz
            </span>
            <span className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-1 animate-pulse bg-accent align-middle" />
            <br />
            <span className="text-text-strong/90">{t('hero.tagline')}</span>
          </h1>

          <p className="animate-fade-up [animation-delay:240ms] max-w-xl text-base text-muted sm:text-lg">
            {t('hero.subtitle')}
          </p>

          <div className="animate-fade-up [animation-delay:360ms] flex w-full flex-col gap-3 pt-2 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:flex-wrap">
            <a
              href="#projects"
              className="group inline-flex justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-accent/40"
            >
              {t('hero.primaryButton')}
              <span className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex justify-center rounded-lg border border-border bg-bg-elev px-5 py-2.5 text-sm font-medium text-text-strong transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              {t('hero.secondaryButton')}
            </a>
          </div>
        </div>

        <div className="relative animate-fade-in [animation-delay:500ms]">
          <div className="pointer-events-none absolute -top-6 -right-2 z-10 hidden animate-float min-[420px]:block sm:-top-10 sm:-right-8">
            <SvgArtMark
              size={90}
              className="drop-shadow-[0_0_20px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]"
            />
          </div>
          <Hero3DViewer />
        </div>
      </Container>

      <a
        href="#about"
        aria-label={t('nav.about')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition hover:text-accent sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          scroll
        </span>
        <span
          aria-hidden="true"
          className="flex h-9 w-5 justify-center rounded-full border border-border/80 p-1"
        >
          <span className="block h-1.5 w-1 animate-bounce-soft rounded-full bg-accent" />
        </span>
      </a>
    </section>
  );
}
