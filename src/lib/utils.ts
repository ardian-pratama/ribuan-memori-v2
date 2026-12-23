import { Easing, interpolate } from 'remotion';
import { FPS, SCENES } from '../data';

export const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

export const frac = (n: number): number => n - Math.floor(n);

export const randSeed = (seed: number): number => frac(Math.sin(seed * 12.9898) * 43758.5453);

const hexToRgb = (hex: string): [number, number, number] => {
  const clean = hex.replace('#', '');
  const v = Number.parseInt(clean, 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
};

export const mixColor = (hexA: string, hexB: string, t: number): string => {
  const k = clamp01(t);
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(r1 + (r2 - r1) * k);
  const g = Math.round(g1 + (g2 - g1) * k);
  const b = Math.round(b1 + (b2 - b1) * k);
  return `rgb(${r}, ${g}, ${b})`;
};

// Beat dari SPEC.md: beatT(n) = 0.424 + n * 0.6249 detik
export const beatPulse = (frame: number): number => {
  const sec = frame / FPS;
  const idx = Math.floor((sec - 0.424) / 0.6249);
  if (idx < 0) return 0;
  const beatFrame = (0.424 + idx * 0.6249) * FPS;
  const age = frame - beatFrame;
  if (age < 0 || age > 8) return 0;
  return interpolate(age, [0, 8], [1, 0], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

export const cariIndexScene = (frame: number): number => {
  for (let i = 0; i < SCENES.length; i += 1) {
    const s = SCENES[i];
    if (frame >= s.from && frame < s.to) return i;
  }
  return frame < 0 ? 0 : SCENES.length - 1;
};
