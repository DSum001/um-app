interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  index?: number;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  index,
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const numberLabel =
    typeof index === 'number' ? String(index).padStart(2, '0') : undefined;

  return (
    <div className={`max-w-2xl mb-10 ${alignment}`}>
      {eyebrow && (
        <div
          className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
        >
          {align === 'center' && (
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-accent to-transparent"
            />
          )}
          {align !== 'center' && (
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-accent to-transparent"
            />
          )}
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {numberLabel && (
              <span className="mr-2 font-mono text-muted">{numberLabel}.</span>
            )}
            {eyebrow}
          </p>
          {align === 'center' && (
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-accent to-transparent"
            />
          )}
        </div>
      )}
      <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-text-strong">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-muted">{description}</p>
      )}
    </div>
  );
}
