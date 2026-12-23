import { Easing } from 'remotion';
import { FPS } from '../data';
import type { Posisi, Scene, Transisi, Ukuran } from '../data';
import type { Baris } from './parseLrc';

export type LyricAnchor = {
  size: number;
  y: number;
  align: 'top' | 'center' | 'bottom';
  rot: number;
};

const LYRIC_FONT_SIZE: Record<Ukuran, number> = {
  besar: 82,
  sedang: 74,
  kecil: 68,
};

const DEFAULT_LYRIC_Y: Record<Posisi, { y: number; align: 'top' | 'center' | 'bottom' }> = {
  atas: { y: 310, align: 'top' },
  tengah: { y: 840, align: 'center' },
  bawah: { y: 1470, align: 'bottom' },
};

// Posisi & sudut miring halus per scene agar selalu aman di zona x 60-940, y 150-1500
const SCENE_LYRIC_TWEAK: Record<string, Partial<{ y: number; rot: number; align: 'top' | 'center' | 'bottom' }>> = {
  S01: { y: 760, rot: -1.6 },
  S02: { y: 1448, rot: -2.0 },
  S03: { y: 300, rot: 1.2 },
  S04: { y: 1455, rot: -1.8 },
  S05: { y: 860, rot: -1.4 },
  S06: { y: 310, rot: -1.6 },
  S07: { y: 1465, rot: 1.1 },
  S08: { y: 1450, rot: -2.0 },
  S09: { y: 860, rot: -1.3 },
  S10: { y: 775, rot: 1.4 },
  S11: { y: 1425, rot: -2.0 },
  S12: { y: 300, rot: -1.2 },
  S13: { y: 860, rot: 1.2 },
  S14: { y: 1460, rot: -1.5 },
  S15: { y: 300, rot: 1.3 },
  S16: { y: 860, rot: -1.2 },
  S17: { y: 1440, rot: -2.0 },
};

export const getLyricAnchor = (scene: Scene): LyricAnchor => {
  const base = DEFAULT_LYRIC_Y[scene.posisi];
  const tweak = SCENE_LYRIC_TWEAK[scene.id];
  return {
    size: LYRIC_FONT_SIZE[scene.ukuran],
    y: tweak?.y ?? base.y,
    align: tweak?.align ?? base.align,
    rot: tweak?.rot ?? -1.6,
  };
};

let cachedMeasureCtx: CanvasRenderingContext2D | null = null;
const widthCache = new Map<string, number>();

const isHandReady = (): number => {
  if (typeof document !== 'undefined' && document.fonts) {
    try {
      return document.fonts.check('700 68px "Caveat"') ? 1 : 0;
    } catch {
      return 0;
    }
  }
  return 0;
};

const estimateFallbackWidth = (text: string, size: number): number => {
  let units = 0;
  for (const ch of text) {
    if (ch === ' ') units += 0.24;
    else if (/[ilI1.,:;'`|!]/.test(ch)) units += 0.23;
    else if (/[mwMWQGOD]/.test(ch)) units += 0.56;
    else if (/[A-Z]/.test(ch)) units += 0.45;
    else if (/[?()]/.test(ch)) units += 0.36;
    else units += 0.38;
  }
  return units * size;
};

const measureHandWidth = (text: string, size: number): number => {
  if (!text) return 0;
  const key = `${isHandReady()}|${size}|${text}`;
  const cached = widthCache.get(key);
  if (cached !== undefined) return cached;

  let width = estimateFallbackWidth(text, size);
  if (typeof document !== 'undefined') {
    try {
      if (!cachedMeasureCtx) {
        const canvas = document.createElement('canvas');
        cachedMeasureCtx = canvas.getContext('2d');
      }
      if (cachedMeasureCtx) {
        cachedMeasureCtx.font = `700 ${size}px "Caveat", cursive`;
        const metrics = cachedMeasureCtx.measureText(text);
        const bboxRight = Number.isFinite(metrics.actualBoundingBoxRight)
          ? metrics.actualBoundingBoxRight
          : metrics.width;
        width = Math.max(metrics.width, bboxRight);
      }
    } catch {
      // Gunakan perkiraan lebar bawaan jika canvas tidak tersedia
    }
  }
  widthCache.set(key, width);
  return width;
};

export type WrappedLine = { words: { w: string; t: number; idx: number; width: number }[]; width: number };

const wrapBalancedLines = (
  words: { w: string; t: number; idx: number }[],
  size: number,
  maxInnerW: number,
): WrappedLine[] => {
  if (words.length === 0) return [];
  const spaceW = Math.max(size * 0.22, measureHandWidth(' ', size));
  const measured = words.map((item) => ({
    ...item,
    width: measureHandWidth(item.w, size),
  }));

  const buildLines = (limit: number): WrappedLine[] => {
    const rows: WrappedLine[] = [];
    let current: WrappedLine = { words: [], width: 0 };
    for (const mw of measured) {
      const addW = current.words.length === 0 ? mw.width : spaceW + mw.width;
      if (current.words.length > 0 && current.width + addW > limit && rows.length < 3) {
        rows.push(current);
        current = { words: [mw], width: mw.width };
      } else {
        current.words.push(mw);
        current.width += addW;
      }
    }
    if (current.words.length > 0) rows.push(current);
    return rows;
  };

  let lines = buildLines(maxInnerW);
  if (lines.length >= 2 && lines[lines.length - 1].words.length === 1 && measured.length >= 4) {
    const totalW = measured.reduce((acc, item) => acc + item.width, 0) + spaceW * (measured.length - 1);
    const targetLimit = Math.min(maxInnerW, Math.max((totalW / lines.length) * 1.12, maxInnerW * 0.58));
    const candidate = buildLines(targetLimit);
    if (candidate.length === lines.length) {
      lines = candidate;
    }
  }
  return lines;
};

export const getLineRevealMetrics = (
  baris: Baris,
  frame: number,
  size: number,
  rotDeg: number,
): {
  lines: WrappedLine[];
  padL: number;
  padR: number;
  padY: number;
  lineHeight: number;
  rowGap: number;
  cardW: number;
  cardH: number;
  latestIdx: number;
} => {
  const sec = frame / FPS;
  const rotRad = (Math.abs(rotDeg) * Math.PI) / 180;
  const safeMaxW = Math.floor(880 / (Math.cos(rotRad) + 0.14 * Math.sin(rotRad)));
  const padL = Math.round(size * 0.48);
  const padR = Math.round(size * 0.62);
  const padY = Math.round(size * 0.24);
  const lineHeight = Math.round(size * 1.16);
  const rowGap = Math.round(size * 0.08);
  const maxInnerW = Math.max(260, safeMaxW - padL - padR);

  const visible = baris.words
    .map((word, idx) => ({ w: word.w, t: word.t, idx }))
    .filter((item) => sec >= item.t - 2 / FPS);

  const lines = wrapBalancedLines(visible, size, maxInnerW);
  const maxLineW = lines.reduce((acc, row) => Math.max(acc, row.width), 0);
  const cardW = lines.length > 0 ? Math.min(safeMaxW, Math.ceil(maxLineW + padL + padR)) : 0;
  const cardH =
    lines.length > 0
      ? Math.ceil(lines.length * lineHeight + Math.max(0, lines.length - 1) * rowGap + padY * 2)
      : 0;

  let latestIdx = -1;
  for (let i = 0; i < baris.words.length; i += 1) {
    if (sec >= baris.words[i].t) latestIdx = i;
  }

  return { lines, padL, padR, padY, lineHeight, rowGap, cardW, cardH, latestIdx };
};

export const computeCenterY = (anchor: LyricAnchor, cardH: number): number => {
  let centerY = anchor.y;
  if (anchor.align === 'top') centerY = anchor.y + cardH / 2;
  else if (anchor.align === 'bottom') centerY = anchor.y - cardH / 2;
  const minCenter = 160 + cardH / 2;
  const maxCenter = 1492 - cardH / 2;
  return Math.min(maxCenter, Math.max(minCenter, centerY));
};

export const computeCardExitStyle = (
  trans: Transisi,
  q: number,
): { opacity: number; dx: number; dy: number; scale: number; blur: number } => {
  const e = Easing.inOut(Easing.quad)(q);
  switch (trans) {
    case 'whip':
      return { opacity: 1 - e, dx: -260 * e, dy: 0, scale: 1 - 0.04 * e, blur: 6 * Math.sin(q * Math.PI) };
    case 'geser':
      return { opacity: 1 - e * 0.9, dx: -210 * e, dy: 0, scale: 0.97 + 0.03 * (1 - e), blur: 2 * e };
    case 'zoomKeluar':
      return { opacity: 1 - e, dx: 0, dy: 0, scale: 1 - 0.14 * e, blur: 2.5 * e };
    case 'rana':
    case 'kilat':
      return { opacity: q < 0.5 ? 1 - q * 0.4 : Math.max(0, 1 - (q - 0.5) * 4), dx: 0, dy: 0, scale: 1, blur: 0 };
    case 'cahaya':
    case 'larut':
    case 'tutup':
    default:
      return { opacity: 1 - e, dx: 0, dy: -18 * e, scale: 1 - 0.03 * e, blur: 1.8 * e };
  }
};

export const computeCardEnterStyle = (
  trans: Transisi,
  q: number,
): { opacity: number; dx: number; dy: number; scale: number; blur: number } => {
  const e = Easing.out(Easing.cubic)(q);
  switch (trans) {
    case 'whip':
      return { opacity: e, dx: 240 * (1 - e), dy: 0, scale: 1 + 0.03 * (1 - e), blur: 6 * Math.sin(q * Math.PI) };
    case 'geser':
      return { opacity: Math.min(1, e * 1.15), dx: 220 * (1 - e), dy: 0, scale: 0.97 + 0.03 * e, blur: 1.5 * (1 - e) };
    case 'zoomKeluar':
      return { opacity: e, dx: 0, dy: 0, scale: 1.1 - 0.1 * e, blur: 2 * (1 - e) };
    case 'rana':
    case 'kilat':
      return { opacity: q < 0.42 ? 0 : Math.min(1, (q - 0.42) * 3.5), dx: 0, dy: 8 * (1 - e), scale: 0.98 + 0.02 * e, blur: 0 };
    case 'cahaya':
    case 'larut':
    case 'tutup':
    default:
      return { opacity: e, dx: 0, dy: 20 * (1 - e), scale: 0.96 + 0.04 * e, blur: 1.6 * (1 - e) };
  }
};
