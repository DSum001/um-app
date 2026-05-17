import { useTranslation } from 'react-i18next';
import { Container } from '../ui/Container';
import { SvgArtMark } from '../ui/SvgArtMark';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ThemeToggle } from '../ui/ThemeToggle';
import { FunModeToggle } from '../ui/FunModeToggle';

const linkKeys = ['about', 'hobbies', 'skills', 'projects', 'contact'] as const;

export function Navbar() {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur">
      <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 lg:flex-nowrap lg:py-0">
        <a
          href="#top"
          data-easter-egg="logo"
          className="flex min-w-0 items-center gap-2 font-semibold tracking-tight text-text-strong transition hover:text-accent"
        >
          <SvgArtMark size={32} animated={false} />
          <span className="truncate">Ummmmmz</span>
        </a>

        <div className="order-3 flex w-full items-center justify-between gap-2 lg:order-none lg:w-auto lg:justify-end lg:gap-6">
          <nav aria-label={t('nav.home')}>
            <ul className="hidden gap-6 text-sm text-muted lg:flex">
              {linkKeys.map((key) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className="transition-colors hover:text-text-strong"
                  >
                    {t(`nav.${key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-0.5 lg:flex-none lg:overflow-visible lg:pb-0">
            <ThemeToggle />
            <LanguageToggle />
            <FunModeToggle />
          </div>
        </div>
      </Container>
    </header>
  );
}
