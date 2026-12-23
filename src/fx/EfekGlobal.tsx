import { useMemo } from 'react';
import type { FC } from 'react';
import { AbsoluteFill } from 'remotion';
import { H, W, WARNA } from '../data';
import type { Rasa } from '../data';
import { randSeed } from '../lib/utils';

export const EfekGlobal: FC<{ rasa: Rasa; frame: number }> = ({ rasa, frame }) => {
  const bucket = Math.floor(frame / 3);
  const vignetteEdge =
    rasa === 'pedih'
      ? 'rgba(18, 30, 44, 0.56)'
      : rasa === 'hangat'
        ? 'rgba(34, 18, 12, 0.46)'
        : rasa === 'ikhlas'
          ? 'rgba(27, 21, 18, 0.32)'
          : 'rgba(27, 21, 18, 0.48)';

  const grains = useMemo(
    () =>
      Array.from({ length: 120 }, (_, i) => {
        const seed = bucket * 137 + i + 1;
        return {
          x: randSeed(seed * 1.13) * W,
          y: randSeed(seed * 2.71) * H,
          r: 1.0 + randSeed(seed * 3.97) * 1.8,
          o: 0.025 + randSeed(seed * 5.23) * 0.055,
          terang: randSeed(seed * 7.19) > 0.5,
        };
      }),
    [bucket],
  );

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 82% 76% at 50% 48%, rgba(0,0,0,0) 48%, ${vignetteEdge} 100%)`,
        }}
      />
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{ position: 'absolute', inset: 0, mixBlendMode: 'soft-light' }}
      >
        {grains.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r={pt.r}
            fill={pt.terang ? WARNA.kertas : WARNA.bg}
            fillOpacity={pt.o}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
