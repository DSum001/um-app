import {
  forwardRef,
  useCallback,
  type CSSProperties,
  type ElementType,
  type MouseEvent,
  type ReactNode,
} from 'react';

interface SpotlightCardProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  spotlightColor?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

export const SpotlightCard = forwardRef<HTMLElement, SpotlightCardProps>(
  function SpotlightCard(
    {
      as: Tag = 'div',
      children,
      className = '',
      style,
      spotlightColor = 'rgba(168, 85, 247, 0.18)',
      onClick,
    },
    ref,
  ) {
    const handleMove = useCallback((e: MouseEvent<HTMLElement>) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, []);

    const mergedStyle: CSSProperties = {
      ...style,
      ['--spot' as string]: spotlightColor,
    };

    return (
      <Tag
        ref={ref}
        onMouseMove={handleMove}
        onClick={onClick}
        className={`relative overflow-hidden ${className} before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 before:[background:radial-gradient(280px_circle_at_var(--mx,_50%)_var(--my,_50%),var(--spot),transparent_70%)] hover:before:opacity-100`}
        style={mergedStyle}
      >
        {children}
      </Tag>
    );
  },
);
