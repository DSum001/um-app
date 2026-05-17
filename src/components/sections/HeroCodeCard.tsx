const codeLines: { tokens: { text: string; className?: string }[] }[] = [
  {
    tokens: [
      { text: 'const ', className: 'text-[color:var(--color-code-keyword)]' },
      { text: 'developer ', className: 'text-[color:var(--color-code-property)]' },
      { text: '= ', className: 'text-muted' },
      { text: '{', className: 'text-text-strong' },
    ],
  },
  {
    tokens: [
      { text: '  name: ', className: 'text-[color:var(--color-code-property)]' },
      { text: "'Ummmmmz'", className: 'text-[color:var(--color-code-string)]' },
      { text: ',', className: 'text-muted' },
    ],
  },
  {
    tokens: [
      { text: '  role: ', className: 'text-[color:var(--color-code-property)]' },
      { text: "'Software Developer'", className: 'text-[color:var(--color-code-string)]' },
      { text: ',', className: 'text-muted' },
    ],
  },
  {
    tokens: [
      { text: '  stack: ', className: 'text-[color:var(--color-code-property)]' },
      { text: '[', className: 'text-text-strong' },
      { text: "'backend'", className: 'text-[color:var(--color-code-string)]' },
      { text: ', ', className: 'text-muted' },
      { text: "'frontend'", className: 'text-[color:var(--color-code-string)]' },
      { text: ', ', className: 'text-muted' },
      { text: "'full-stack'", className: 'text-[color:var(--color-code-string)]' },
      { text: '],', className: 'text-text-strong' },
    ],
  },
  {
    tokens: [
      { text: '  loves: ', className: 'text-[color:var(--color-code-property)]' },
      { text: '[', className: 'text-text-strong' },
      { text: "'clean code'", className: 'text-[color:var(--color-code-string)]' },
      { text: ', ', className: 'text-muted' },
      { text: "'coffee ☕'", className: 'text-[color:var(--color-code-string)]' },
      { text: '],', className: 'text-text-strong' },
    ],
  },
  {
    tokens: [
      { text: '  status: ', className: 'text-[color:var(--color-code-property)]' },
      { text: "'building cool things'", className: 'text-[color:var(--color-code-string)]' },
      { text: ',', className: 'text-muted' },
    ],
  },
  {
    tokens: [{ text: '};', className: 'text-text-strong' }],
  },
];

export function HeroCodeCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-bg-elev/90 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex items-center justify-between gap-3 border-b border-border/60 bg-black/30 px-3 py-3 sm:px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-red-500/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-green-500/80" />
        </div>
        <span className="min-w-0 truncate font-mono text-[11px] text-muted sm:text-xs">~/ummmmmz/profile.ts</span>
        <span className="w-10" />
      </div>

      <pre
        aria-label="Developer profile snippet"
        className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-sm"
      >
        <code>
          {codeLines.map((line, i) => (
            <div key={i} className="flex">
              <span className="mr-4 inline-block w-5 select-none text-right text-muted/50">
                {i + 1}
              </span>
              <span>
                {line.tokens.map((t, j) => (
                  <span key={j} className={t.className}>
                    {t.text}
                  </span>
                ))}
              </span>
            </div>
          ))}
          <div className="mt-2 flex">
            <span className="mr-4 inline-block w-5 select-none text-right text-muted/50">
              {codeLines.length + 1}
            </span>
            <span className="text-accent">
              ▸{' '}
              <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent align-middle" />
            </span>
          </div>
        </code>
      </pre>
    </div>
  );
}
