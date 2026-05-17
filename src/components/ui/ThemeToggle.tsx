import { themes } from '../../constants/themes';
import { useTheme } from '../../hooks/useTheme';

export function ThemeToggle() {
  const { theme: currentTheme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme"
      className="inline-flex items-center rounded-full border border-border bg-bg-elev/70 p-1"
    >
      {themes.map((theme) => {
        const active = currentTheme === theme.id;

        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => setTheme(theme.id)}
            aria-label={`${theme.label} theme`}
            aria-pressed={active}
            title={`${theme.label} theme`}
            className={
              'grid h-7 w-7 place-items-center rounded-full transition hover:bg-border/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ' +
              (active ? 'bg-border shadow-sm shadow-accent/20' : '')
            }
          >
            <span className="sr-only">{theme.label}</span>
            <span
              aria-hidden="true"
              className="grid h-4 w-4 grid-cols-2 overflow-hidden rounded-full border border-white/30 shadow-sm"
            >
              <span style={{ backgroundColor: theme.colors[0] }} />
              <span style={{ backgroundColor: theme.colors[1] }} />
              <span
                className="col-span-2"
                style={{ backgroundColor: theme.colors[2] }}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}
