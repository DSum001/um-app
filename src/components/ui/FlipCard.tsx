import {
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

interface FlipCardProps {
  front: ReactNode;
  back: ReactNode;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

export function FlipCard({
  front,
  back,
  className = '',
  style,
  ariaLabel,
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlipped((v) => !v);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={ariaLabel}
      onClick={() => setFlipped((v) => !v)}
      onKeyDown={onKey}
      className={`group relative cursor-pointer outline-none [perspective:1000px] focus-visible:ring-2 focus-visible:ring-accent ${className}`}
      style={style}
    >
      <div
        className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        <div className="[backface-visibility:hidden]">{front}</div>
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {back}
        </div>
      </div>
    </div>
  );
}
