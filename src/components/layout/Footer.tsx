import { useTranslation } from 'react-i18next';
import { Container } from '../ui/Container';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-border/60 py-8 text-sm text-muted">
      <Container className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p>{t('footer.text', { year })}</p>
        <p className="text-muted/80">{t('footer.tagline')}</p>
      </Container>
    </footer>
  );
}
