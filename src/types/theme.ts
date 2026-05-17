export type ThemeId = 'midnight' | 'ocean' | 'forest' | 'daylight' | 'aurora';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  colors: [string, string, string];
}
