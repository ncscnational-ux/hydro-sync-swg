export type Palette = 'ocean' | 'forest' | 'arctic' | 'teal';
export type Mode = 'light' | 'dark' | 'system';
export const palettes: { id: Palette; name: string; colors: { hex: string; name: string }[] }[] = [
  { id: 'ocean', name: 'Deep Ocean', colors: [{ hex: '#071D2B', name: 'Deep Navy' }, { hex: '#123B4A', name: 'Ocean Blue' }, { hex: '#168C91', name: 'Teal' }, { hex: '#75D6D0', name: 'Aqua' }] },
  { id: 'forest', name: 'Forest Green', colors: [{ hex: '#10251D', name: 'Forest' }, { hex: '#1D4937', name: 'Evergreen' }, { hex: '#438B65', name: 'Natural Green' }, { hex: '#A3D6AE', name: 'Mint' }] },
  { id: 'arctic', name: 'Arctic Water', colors: [{ hex: '#101F35', name: 'Midnight Blue' }, { hex: '#234B70', name: 'Steel Blue' }, { hex: '#4C9BC5', name: 'Sky Blue' }, { hex: '#A5E4EC', name: 'Ice Aqua' }] },
  { id: 'teal', name: 'Deep Teal', colors: [{ hex: '#092B2B', name: 'Dark Teal' }, { hex: '#105653', name: 'Deep Sea Green' }, { hex: '#168F83', name: 'Emerald Teal' }, { hex: '#8ADBC5', name: 'Seafoam' }] },
];
export const isPalette = (v: unknown): v is Palette => palettes.some(p => p.id === v);
export const isMode = (v: unknown): v is Mode => v === 'light' || v === 'dark' || v === 'system';
export const resolveMode = (mode: Mode, systemDark: boolean): 'light' | 'dark' => mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;
