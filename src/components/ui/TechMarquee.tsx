import { skillGroups } from '../../data/skills';

function uniqueTechs(): string[] {
  const seen = new Set<string>();
  for (const group of skillGroups) {
    for (const s of group.skills) {
      if (!seen.has(s.name)) seen.add(s.name);
    }
  }
  return Array.from(seen);
}

const items = uniqueTechs();

export function TechMarquee() {
  return (
    <div
      aria-hidden="true"
      className="group relative overflow-hidden border-y border-border/60 bg-bg-elev/30 py-4"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent"
      />

      <div className="flex w-max gap-10 whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
        {[...items, ...items].map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="font-mono text-sm tracking-widest text-muted/80"
          >
            {tech}
            <span className="ml-10 text-accent/40">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
