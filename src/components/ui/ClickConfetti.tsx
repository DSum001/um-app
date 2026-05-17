import { useEffect } from 'react';
import { useFunMode } from '../../hooks/useFunMode';

const EMOJIS = ['✨', '🎉', '💜', '🚀', '🪄', '🌈', '⭐', '🤘', '👀', '💫'];

function spawnBurst(x: number, y: number, count = 10): void {
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement('span');
    el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)] ?? '✨';
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const distance = 60 + Math.random() * 80;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 40;
    const rot = (Math.random() - 0.5) * 540;
    el.style.cssText = [
      'position:fixed',
      `left:${x}px`,
      `top:${y}px`,
      'z-index:9999',
      'pointer-events:none',
      'font-size:20px',
      'will-change:transform,opacity',
      'user-select:none',
      `--dx:${dx}px`,
      `--dy:${dy}px`,
      `--rot:${rot}deg`,
      'animation:umz-confetti 900ms cubic-bezier(0.16,1,0.3,1) forwards',
    ].join(';');
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }
}

export function ClickConfetti() {
  const { funMode } = useFunMode();

  useEffect(() => {
    if (!funMode) return;
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0) return;
      spawnBurst(e.clientX, e.clientY);
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, [funMode]);

  return null;
}

export function spawnEmojiRain(emoji: string, count = 70, durationMs = 3800): void {
  const W = window.innerWidth;
  // Gentle ease-out so motion feels like floating down, not snapping.
  const easings = [
    'cubic-bezier(0.22, 0.61, 0.36, 1)',
    'cubic-bezier(0.16, 1, 0.3, 1)',
    'cubic-bezier(0.33, 1, 0.68, 1)',
  ];
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement('span');
    el.textContent = emoji;
    // Stratified horizontal spread so coverage feels even, not clumpy.
    const left = ((i + Math.random()) / count) * W;
    const drift = (Math.random() - 0.5) * 220;
    const rot = (Math.random() - 0.5) * 540;
    const size = 16 + Math.random() * 26;
    // Bigger drops fall a touch faster — feels physical.
    const sizeFactor = 1 - (size - 16) / 80;
    const dur = durationMs * (0.85 + Math.random() * 0.5) * sizeFactor;
    const delay = Math.random() * 1400;
    const peak = (0.75 + Math.random() * 0.25).toFixed(2);
    const easing = easings[i % easings.length];
    el.style.cssText = [
      'position:fixed',
      `left:${left}px`,
      'top:0',
      'z-index:9999',
      'pointer-events:none',
      `font-size:${size}px`,
      'will-change:transform,opacity',
      'user-select:none',
      'filter:drop-shadow(0 2px 6px rgba(0,0,0,0.18))',
      `--drift:${drift}px`,
      `--rot:${rot}deg`,
      `--peak-opacity:${peak}`,
      `animation:umz-rain ${dur}ms ${easing} ${delay}ms forwards`,
    ].join(';');
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }
}

export function konamiConfettiShower(): void {
  const W = window.innerWidth;
  const H = window.innerHeight;
  for (let i = 0; i < 80; i += 1) {
    setTimeout(() => {
      spawnBurst(Math.random() * W, Math.random() * H * 0.6, 4);
    }, i * 30);
  }
}
