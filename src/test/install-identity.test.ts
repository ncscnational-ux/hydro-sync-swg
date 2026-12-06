import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const manifest = JSON.parse(readFileSync('public/manifest.webmanifest', 'utf8')) as {
  name: string;
  short_name: string;
  id: string;
  start_url: string;
  scope: string;
  display: string;
  icons: { src: string; sizes: string; type: string; purpose: string }[];
};

describe('HydroSync installation identity', () => {
  it('identifies the installed application as HydroSync', () => {
    expect(manifest.name).toBe('HydroSync');
    expect(manifest.short_name).toBe('HydroSync');
  });
  it('opens the existing app entry point in standalone mode', () => {
    expect(manifest.id).toBe('/');
    expect(manifest.start_url).toBe('/');
    expect(manifest.scope).toBe('/');
    expect(manifest.display).toBe('standalone');
  });
  it('provides real PNG files at the required regular and maskable sizes', () => {
    for (const purpose of ['any', 'maskable']) {
      for (const size of [192, 512]) {
        const icon = manifest.icons.find(item => item.purpose === purpose && item.sizes === `${size}x${size}`);
        expect(icon).toBeDefined();
        if (!icon) throw new Error(`Missing ${purpose} ${size} icon`);
        expect(icon.type).toBe('image/png');
        const png = readFileSync(`public${icon.src}`);
        expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
        expect(png.readUInt32BE(16)).toBe(size);
        expect(png.readUInt32BE(20)).toBe(size);
      }
    }
  });
});