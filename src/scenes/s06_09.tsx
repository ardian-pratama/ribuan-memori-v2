import type { CSSProperties, FC } from 'react';
import { Easing, interpolate, spring } from 'remotion';
import { IkonHati, IkonSampah } from '../components/Ikon';
import { Siluet } from '../components/Siluet';
import { FPS, W, WARNA } from '../data';
import type { Foto, Rasa } from '../data';
import { FONT_IOS } from '../design/tokens';
import { clamp01 } from '../lib/utils';

const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const
};

const STRIP_S07: ReadonlyArray<{ foto: Foto; rasa: Rasa }> = [
  { foto: 'berdua', rasa: 'tanya' },
  { foto: 'jendela', rasa: 'tanya' },
  { foto: 'apiUnggun', rasa: 'hangat' },
  { foto: 'rombongan', rasa: 'tanya' },
  { foto: 'lambaian', rasa: 'ikhlas' },
  { foto: 'jalan', rasa: 'hangat' },
  { foto: 'hujan', rasa: 'pedih' },
  { foto: 'berdua', rasa: 'hangat' },
  { foto: 'rombongan', rasa: 'ikhlas' }
];

const GRID_PHOTOS: readonly Foto[] = [
  'berdua',
  'rombongan',
  'jendela',
  'lambaian',
  'apiUnggun',
  'jalan',
  'hujan'
];
const GRID_RASAS: readonly Rasa[] = ['tanya', 'hangat', 'pedih', 'ikhlas'];

const S06: FC<{ p: number; f: number }> = ({ f }) => {
  const op = interpolate(f, [0, 8], [0, 1], CLAMP);
  const wave = Math.sin(f * 0.24);
  const pulseHeart = 1 + Math.max(0, wave) * 0.14;
  const pulseTrash = 1 + Math.max(0, -wave) * 0.14;

  const btnBase: CSSProperties = {
    width: 124,
    height: 124,
    borderRadius: '50%',
    backgroundColor: 'rgba(42, 34, 30, 0.56)',
    border: '2px solid rgba(244, 235, 221, 0.38)',
    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',
    boxShadow: '0 14px 36px rgba(10, 6, 4, 0.42)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        bottom: 184,
        width: 880,
        transform: 'translateX(-50%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 150,
        opacity: op
      }}
    >
      <div style={{ ...btnBase, transform: `scale(${pulseHeart.toFixed(4)})` }}>
        <IkonHati
          size={52}
          color={WARNA.bata}
        />
      </div>
      <div style={{ ...btnBase, transform: `scale(${pulseTrash.toFixed(4)})` }}>
        <IkonSampah
          size={48}
          color={WARNA.kertas}
        />
      </div>
    </div>
  );
};

const S07: FC<{ p: number; f: number }> = ({ p, f }) => {
  const op = interpolate(f, [0, 10], [0, 1], CLAMP);
  const shiftX = interpolate(p, [0, 1], [100, -478], {
    easing: Easing.inOut(Easing.quad),
    ...CLAMP
  });
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: op }}>
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          fontFamily: FONT_IOS,
          fontSize: 44,
          fontWeight: 700,
          color: WARNA.kertas,
          textShadow: '0 4px 16px rgba(27, 21, 18, 0.58)'
        }}
      >
        Foto
      </div>
      <div
        style={{
          position: 'absolute',
          top: 242,
          left: 0,
          width: W,
          height: 184,
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 18,
            transform: `translateX(${shiftX.toFixed(2)}px)`
          }}
        >
          {STRIP_S07.map((item, i) => (
            <div
              key={`strip-s07-${i}`}
              style={{
                width: 146,
                height: 176,
                borderRadius: 16,
                overflow: 'hidden',
                flexShrink: 0,
                border: '2px solid rgba(244, 235, 221, 0.42)',
                boxSizing: 'border-box',
                boxShadow: '0 10px 24px rgba(10, 6, 4, 0.36)'
              }}
            >
              <Siluet
                foto={item.foto}
                rasa={item.rasa}
                id={`s07-th-${i}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const S08: FC<{ p: number; f: number }> = ({ f }) => {
  const sp = spring({
    frame: Math.max(0, f - 4),
    fps: FPS,
    config: { damping: 11, stiffness: 170, mass: 0.7 }
  });

  const rippleP = interpolate(f, [4, 28], [0, 1], {
    easing: Easing.out(Easing.cubic),
    ...CLAMP
  });

  const rippleOp = interpolate(f, [4, 28], [0.65, 0], CLAMP);
  const rScale = 1 + rippleP * 0.62;

  return (
    <div
      style={{
        position: 'absolute',
        left: 540,
        bottom: 184,
        width: 124,
        height: 124,
        transform: 'translate(-50%, -50%)',
        transformOrigin: 'center center'
      }}
    >
      {/* Ripple */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: 124,
          height: 124,
          boxSizing: 'border-box',
          borderRadius: '50%',
          border: '3px solid rgba(244, 235, 221, 0.38)',
          opacity: rippleOp,
          transform: `scale(${rScale.toFixed(3)})`,
          transformOrigin: 'center center'
        }}
      />

      {/* Lingkaran hati */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: 124,
          height: 124,
          borderRadius: '50%',
          backgroundColor: 'rgba(42, 34, 30, 0.56)',
          border: '2px solid rgba(244, 235, 221, 0.38)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          boxShadow: '0 14px 36px rgba(10, 6, 4, 0.42)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${sp.toFixed(4)})`,
          transformOrigin: 'center center'
        }}
      >
        <IkonHati
          size={64}
          color={WARNA.bata}
        />
      </div>
    </div>
  );
};

const S09: FC<{ p: number; f: number }> = ({ p, f }) => {
  const pullScale = interpolate(p, [0, 1], [1.14, 0.88], {
    easing: Easing.out(Easing.quad),
    ...CLAMP
  });
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div
        style={{
          width: 880,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 14,
          transform: `scale(${pullScale.toFixed(4)})`,
          transformOrigin: 'center center'
        }}
      >
        {Array.from({ length: 24 }, (_, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const dist = Math.hypot(col - 1.5, row - 2.5);
          const delay = dist * 2.2;
          const sp = spring({
            frame: Math.max(0, f - delay),
            fps: FPS,
            config: { damping: 16, stiffness: 150, mass: 0.75 }
          });
          const foto = GRID_PHOTOS[(i * 3 + row) % GRID_PHOTOS.length];
          const rasa = GRID_RASAS[(i + col) % GRID_RASAS.length];
          return (
            <div
              key={`grid-s09-${i}`}
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: 12,
                overflow: 'hidden',
                border: '1.5px solid rgba(244, 235, 221, 0.35)',
                boxSizing: 'border-box',
                boxShadow: '0 8px 18px rgba(10, 6, 4, 0.32)',
                transform: `scale(${(0.7 + 0.3 * sp).toFixed(3)})`,
                opacity: clamp01(sp * 1.15) * 0.9
              }}
            >
              <Siluet
                foto={foto}
                rasa={rasa}
                id={`s09-g-${i}`}
              />
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 68% 36% at 50% 50%, rgba(27, 21, 18, 0.42) 0%, rgba(27, 21, 18, 0) 100%)'
        }}
      />
    </div>
  );
};

export const HIASAN_S06_09: Partial<
  Record<string, FC<{ p: number; f: number }>>
> = {
  S06,
  S07,
  S08,
  S09
};
