import type { ThemeId, ThemeOption } from '../types/theme';

export const THEME_STORAGE_KEY = 'um-theme';

export const DEFAULT_THEME: ThemeId = 'midnight';

export const themes: ThemeOption[] = [
  {
    id: 'midnight',
    label: 'Midnight',
    colors: ['#a78bfa', '#e879f9', '#38bdf8'],
  },
  {
    id: 'ocean',
    label: 'Ocean',
    colors: ['#22d3ee', '#818cf8', '#2dd4bf'],
  },
  {
    id: 'forest',
    label: 'Forest',
    colors: ['#4ade80', '#fbbf24', '#34d399'],
  },
  {
    id: 'daylight',
    label: 'Daylight',
    colors: ['#7c3aed', '#c026d3', '#0e7490'],
  },
  {
    id: 'aurora',
    label: 'Aurora',
    colors: ['#2dd4bf', '#a78bfa', '#34d399'],
  },
];

export function isThemeId(value: string): value is ThemeId {
  return themes.some((theme) => theme.id === value);
}
