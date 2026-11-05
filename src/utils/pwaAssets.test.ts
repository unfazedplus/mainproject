import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';

const projectFile = (path: string) => readFileSync(resolve(process.cwd(), path));
const manifest = JSON.parse(projectFile('public/manifest.json').toString()) as {
  background_color: string;
  theme_color: string;
  icons: { src: string; sizes: string; type: string; purpose: string }[];
};

function readPng(path: string) {
  const image = projectFile(path);
  expect(image.subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  expect(image.toString('ascii', 12, 16)).toBe('IHDR');
  expect(image[24]).toBe(8);
  expect([2, 6]).toContain(image[25]);
  expect(image[28]).toBe(0);

  const width = image.readUInt32BE(16);
  const height = image.readUInt32BE(20);
  const channels = image[25] === 6 ? 4 : 3;
  const dataChunks: Buffer[] = [];

  for (let offset = 8; offset < image.length;) {
    const length = image.readUInt32BE(offset);
    if (image.toString('ascii', offset + 4, offset + 8) === 'IDAT') {
      dataChunks.push(image.subarray(offset + 8, offset + 8 + length));
    }
    offset += length + 12;
  }

  expect(inflateSync(Buffer.concat(dataChunks))).toHaveLength((width * channels + 1) * height);
  return { width, height };
}

describe('installed app launch assets', () => {
  it('uses the deep slate theme for the native launch background', () => {
    expect(manifest.background_color).toBe('#0b1220');
    expect(manifest.theme_color).toBe(manifest.background_color);
    expect(projectFile('index.html').toString()).toContain(
      `<meta name="theme-color" content="${manifest.theme_color}" />`,
    );
  });

  it('provides real PNGs matching every declared icon size', () => {
    for (const icon of manifest.icons) {
      const dimensions = readPng(`public/${icon.src}`);
      expect(`${dimensions.width}x${dimensions.height}`).toBe(icon.sizes);
      expect(icon.type).toBe('image/png');
    }
    expect(manifest.icons.some(icon => icon.purpose === 'any' && icon.sizes === '192x192')).toBe(true);
    expect(manifest.icons.some(icon => icon.purpose === 'any' && icon.sizes === '512x512')).toBe(true);
    expect(manifest.icons.some(icon => icon.purpose === 'maskable' && icon.sizes === '512x512')).toBe(true);
  });

  it('preserves the complete header logo and wordmark in the vector master', () => {
    const brand = projectFile('src/components/Logo.tsx').toString();
    const icon = projectFile('public/icons/app-icon.svg').toString();
    const paths = (svg: string) => [...svg.matchAll(/<path d="([^"]+)"/g)].map(match => match[1]);
    expect(paths(icon)).toEqual(paths(brand));
  });

  it('centers the proportional header logo inside the maskable safe zone', () => {
    const brand = projectFile('src/components/Logo.tsx').toString();
    const icon = new DOMParser().parseFromString(
      projectFile('public/icons/app-icon.svg').toString(),
      'image/svg+xml',
    );
    const logo = icon.querySelector('svg svg');
    expect(logo).not.toBeNull();
    if (!logo) throw new Error('Missing the complete header logo');

    const viewBox = logo.getAttribute('viewBox');
    expect(brand).toContain(`viewBox="${viewBox}"`);
    const [, , brandWidth, brandHeight] = viewBox!.split(' ').map(Number);
    const width = Number(logo.getAttribute('width'));
    const height = Number(logo.getAttribute('height'));
    const iconSize = Number(icon.documentElement.getAttribute('width'));

    expect(width / height).toBeCloseTo(brandWidth / brandHeight);
    expect(Number(logo.getAttribute('x')) + width / 2).toBe(iconSize / 2);
    expect(Number(logo.getAttribute('y')) + height / 2).toBe(iconSize / 2);
    expect(Math.hypot(width / 2, height / 2)).toBeLessThanOrEqual(iconSize * 0.4);
  });

  it('provides a correctly sized Apple touch icon', () => {
    expect(readPng('public/icons/apple-touch-icon.png')).toEqual({ width: 180, height: 180 });
    expect(projectFile('index.html').toString()).toContain(
      '<link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />',
    );
  });
});
