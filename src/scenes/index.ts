import type { FC } from 'react';
import { HIASAN_S01_05 } from './s01_05';
import { HIASAN_S06_09 } from './s06_09';
import { HIASAN_S10_13 } from './s10_13';
import { HIASAN_S14_17 } from './s14_17';

export const HIASAN: Partial<Record<string, FC<{ p: number; f: number }>>> = {
  ...HIASAN_S01_05,
  ...HIASAN_S06_09,
  ...HIASAN_S10_13,
  ...HIASAN_S14_17,
};
