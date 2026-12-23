import type { ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate } from 'remotion';
import { Adegan } from '../components/Adegan';
import { W, WARNA } from '../data';
import type { Scene, Transisi } from '../data';

const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

export const renderTransisi = (
  fromScene: Scene,
  toScene: Scene,
  jenis: Transisi,
  q: number,
  frame: number,
): ReactNode => {
  const e = Easing.inOut(Easing.quad)(q);
  switch (jenis) {
    case 'larut':
      return (
        <AbsoluteFill>
          <Adegan scene={fromScene} absFrame={frame} idSuffix="out" />
          <AbsoluteFill style={{ opacity: e }}>
            <Adegan scene={toScene} absFrame={frame} idSuffix="in" />
          </AbsoluteFill>
        </AbsoluteFill>
      );
    case 'rana': {
      const flash =
        q < 0.5
          ? interpolate(q, [0.15, 0.5], [0, 0.92], CLAMP)
          : interpolate(q, [0.5, 0.95], [0.92, 0], CLAMP);
      return (
        <AbsoluteFill>
          {q < 0.5 ? (
            <Adegan scene={fromScene} absFrame={frame} idSuffix="out" />
          ) : (
            <Adegan scene={toScene} absFrame={frame} idSuffix="in" />
          )}
          <AbsoluteFill style={{ backgroundColor: '#FFFFFF', opacity: flash, pointerEvents: 'none' }} />
        </AbsoluteFill>
      );
    }
    case 'whip': {
      const blurPx = Math.sin(q * Math.PI) * 18;
      const scaleBump = 1 + Math.sin(q * Math.PI) * 0.06;
      return (
        <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: WARNA.bg }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `translateX(${(-W * e).toFixed(1)}px) scale(${scaleBump.toFixed(3)})`,
              filter: `blur(${blurPx.toFixed(1)}px)`,
            }}
          >
            <Adegan scene={fromScene} absFrame={frame} idSuffix="out" />
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `translateX(${(W * (1 - e)).toFixed(1)}px) scale(${scaleBump.toFixed(3)})`,
              filter: `blur(${blurPx.toFixed(1)}px)`,
            }}
          >
            <Adegan scene={toScene} absFrame={frame} idSuffix="in" />
          </div>
        </AbsoluteFill>
      );
    }
    case 'geser':
      return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Adegan scene={fromScene} absFrame={frame} idSuffix="out" />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `translateX(${(W * (1 - e)).toFixed(1)}px)`,
              boxShadow: '-24px 0 60px rgba(0, 0, 0, 0.45)',
            }}
          >
            <Adegan scene={toScene} absFrame={frame} idSuffix="in" />
          </div>
        </AbsoluteFill>
      );
    case 'zoomKeluar':
      return (
        <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: WARNA.bg }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${interpolate(e, [0, 1], [1.0, 0.86], CLAMP).toFixed(4)})`,
              opacity: interpolate(e, [0, 1], [1, 0.65], CLAMP),
            }}
          >
            <Adegan scene={fromScene} absFrame={frame} idSuffix="out" />
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${interpolate(e, [0, 1], [1.2, 1.0], CLAMP).toFixed(4)})`,
              opacity: e,
            }}
          >
            <Adegan scene={toScene} absFrame={frame} idSuffix="in" />
          </div>
        </AbsoluteFill>
      );
    case 'cahaya': {
      const leak = Math.sin(q * Math.PI);
      return (
        <AbsoluteFill>
          <Adegan scene={fromScene} absFrame={frame} idSuffix="out" />
          <AbsoluteFill style={{ opacity: e }}>
            <Adegan scene={toScene} absFrame={frame} idSuffix="in" />
          </AbsoluteFill>
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 22% 38%, rgba(255, 198, 120, 0.9) 0%, rgba(232, 155, 76, 0.52) 40%, rgba(232, 155, 76, 0) 78%)',
              mixBlendMode: 'screen',
              opacity: leak * 0.85,
              pointerEvents: 'none',
            }}
          />
        </AbsoluteFill>
      );
    }
    case 'kilat': {
      const flash =
        q < 0.45
          ? interpolate(q, [0, 0.45], [0, 1], CLAMP)
          : interpolate(q, [0.45, 1], [1, 0], { easing: Easing.out(Easing.quad), ...CLAMP });
      return (
        <AbsoluteFill>
          {q < 0.45 ? (
            <Adegan scene={fromScene} absFrame={frame} idSuffix="out" />
          ) : (
            <Adegan scene={toScene} absFrame={frame} idSuffix="in" />
          )}
          <AbsoluteFill style={{ backgroundColor: '#FFFDF8', opacity: flash, pointerEvents: 'none' }} />
        </AbsoluteFill>
      );
    }
    case 'tutup':
    default:
      return <Adegan scene={fromScene} absFrame={frame} idSuffix="out" />;
  }
};
