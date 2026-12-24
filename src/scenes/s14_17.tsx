import type { FC } from 'react';
import { Easing, interpolate, spring } from 'remotion';
import { ProgressMemori } from '../components/ProgressMemori';
import { Siluet } from '../components/Siluet';
import { FPS, H, W, WARNA } from '../data';
import type { Foto, Rasa } from '../data';
import { clamp01, frac, randSeed } from '../lib/utils';

const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const
};

const RAIN_S14 = Array.from({ length: 44 }, (_, i) => ({
  x: randSeed(i * 13.7 + 3) * (W + 120) - 60,
  phase: randSeed(i * 21.1 + 7),
  speed: 1.4 + randSeed(i * 33.3 + 11) * 1.1,
  len: 46 + randSeed(i * 45.9 + 13) * 58,
  op: 0.14 + randSeed(i * 57.1 + 17) * 0.22
}));

const DEW_S14 = Array.from({ length: 28 }, (_, i) => ({
  x: 50 + randSeed(i * 63.3 + 19) * (W - 100),
  y: 110 + randSeed(i * 75.7 + 23) * (H - 220),
  r: 4 + randSeed(i * 87.9 + 29) * 10,
  op: 0.22 + randSeed(i * 99.1 + 31) * 0.28
}));

const DRIPS_S14 = Array.from({ length: 9 }, (_, i) => ({
  x: 80 + randSeed(i * 105.3 + 37) * (W - 160),
  startY: 80 + randSeed(i * 117.7 + 41) * 480,
  speed: 180 + randSeed(i * 129.1 + 43) * 210,
  r: 8 + randSeed(i * 137.9 + 47) * 8
}));

const QUAD_S15: ReadonlyArray<{
  left: number;
  top: number;
  dx: number;
  dy: number;
  rot: number;
}> = [
  { left: 0, top: 0, dx: -320, dy: -260, rot: -6 },
  { left: W / 2, top: 0, dx: 320, dy: -260, rot: 6 },
  { left: 0, top: H / 2, dx: -320, dy: 260, rot: 5 },
  { left: W / 2, top: H / 2, dx: 320, dy: 260, rot: -5 }
];

const MOSAIC_S16: ReadonlyArray<{ foto: Foto; rasa: Rasa }> = [
  { foto: 'berdua', rasa: 'tanya' },
  { foto: 'rombongan', rasa: 'hangat' },
  { foto: 'jendela', rasa: 'tanya' },
  { foto: 'lambaian', rasa: 'ikhlas' },
  { foto: 'apiUnggun', rasa: 'hangat' },
  { foto: 'jalan', rasa: 'ikhlas' },
  { foto: 'hujan', rasa: 'pedih' },
  { foto: 'berdua', rasa: 'ikhlas' },
  { foto: 'rombongan', rasa: 'tanya' },
  { foto: 'apiUnggun', rasa: 'ikhlas' },
  { foto: 'jalan', rasa: 'hangat' },
  { foto: 'lambaian', rasa: 'tanya' }
];

const S14: FC<{ p: number; f: number }> = ({ p, f }) => {
  const sec = f / FPS;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 84% 78% at 50% 48%, rgba(30, 42, 58, 0.08) 38%, rgba(28, 48, 70, 0.56) 100%)',
          opacity: interpolate(p, [0, 0.2], [0.65, 1], CLAMP)
        }}
      />
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{ position: 'absolute', inset: 0 }}
      >
        {RAIN_S14.map((r, i) => {
          const prog = frac(r.phase + sec * r.speed);
          const y = prog * (H + 220) - 120;
          const x = r.x - prog * 90;
          return (
            <line
              key={`rn-s14-${i}`}
              x1={x}
              y1={y}
              x2={x - r.len * 0.2}
              y2={y + r.len}
              stroke='#DCE6F0'
              strokeWidth={2}
              strokeLinecap='round'
              opacity={r.op}
            />
          );
        })}
        {DEW_S14.map((d, i) => (
          <g
            key={`dw-s14-${i}`}
            opacity={d.op}
          >
            <circle
              cx={d.x}
              cy={d.y}
              r={d.r}
              fill='#B8CDE0'
              fillOpacity={0.28}
              stroke='#E4EEF7'
              strokeWidth={1.2}
              strokeOpacity={0.55}
            />
            <circle
              cx={d.x - d.r * 0.32}
              cy={d.y - d.r * 0.32}
              r={Math.max(1.2, d.r * 0.26)}
              fill='#FFFFFF'
              fillOpacity={0.78}
            />
          </g>
        ))}
        {DRIPS_S14.map((dr, i) => {
          const dy = dr.startY + sec * dr.speed;
          if (dy > H + 60) return null;
          return (
            <g key={`dp-s14-${i}`}>
              <path
                d={`M${dr.x} ${dr.startY} L${dr.x} ${dy}`}
                stroke='#CFE0EE'
                strokeOpacity={0.24}
                strokeWidth={dr.r * 0.48}
                strokeLinecap='round'
              />
              <ellipse
                cx={dr.x}
                cy={dy}
                rx={dr.r * 0.85}
                ry={dr.r * 1.15}
                fill='#C6DAEC'
                fillOpacity={0.38}
                stroke='#F0F6FC'
                strokeWidth={1.4}
                strokeOpacity={0.62}
              />
              <circle
                cx={dr.x - dr.r * 0.26}
                cy={dy - dr.r * 0.34}
                r={Math.max(1.5, dr.r * 0.25)}
                fill='#FFFFFF'
                fillOpacity={0.85}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const S15: FC<{ p: number; f: number }> = ({ p, f }) => {
  const joinSp = spring({
    frame: Math.max(0, f - 4),
    fps: FPS,
    config: { damping: 18, stiffness: 110, mass: 0.9 }
  });
  const unite = clamp01(joinSp);
  const seamFlash = interpolate(p, [0.58, 0.72, 0.92], [0, 0.68, 0], CLAMP);
  const borderOp = interpolate(p, [0.0, 0.62, 0.85], [0.5, 0.5, 0], CLAMP);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {QUAD_S15.map((q, i) => {
        const tx = q.dx * (1 - unite);
        const ty = q.dy * (1 - unite);
        const rot = q.rot * (1 - unite);
        return (
          <div
            key={`qd-s15-${i}`}
            style={{
              position: 'absolute',
              left: q.left,
              top: q.top,
              width: W / 2,
              height: H / 2,
              overflow: 'hidden',
              transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) rotate(${rot.toFixed(2)}deg)`,
              boxShadow:
                borderOp > 0.02
                  ? `inset 0 0 0 3px rgba(244, 235, 221, ${borderOp.toFixed(3)}), 0 18px 46px rgba(10, 14, 20, 0.5)`
                  : 'none'
            }}
          >
            <div
              style={{
                position: 'absolute',
                width: W,
                height: H,
                left: q.left === 0 ? 0 : -W / 2,
                top: q.top === 0 ? 0 : -H / 2
              }}
            >
              <Siluet
                foto='hujan'
                rasa='pedih'
                id={`s15-q-${i}`}
              />
            </div>
          </div>
        );
      })}
      {seamFlash > 0.01 ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: W / 2 - 2,
              top: 0,
              width: 4,
              height: H,
              backgroundColor: WARNA.kertas,
              opacity: seamFlash,
              boxShadow: '0 0 24px #FFFFFF'
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: H / 2 - 2,
              width: W,
              height: 4,
              backgroundColor: WARNA.kertas,
              opacity: seamFlash,
              boxShadow: '0 0 24px #FFFFFF'
            }}
          />
        </>
      ) : null}
    </div>
  );
};

const S16: FC<{ p: number; f: number }> = ({ p, f }) => {
  const scaleOut = interpolate(p, [0, 1], [1.14, 0.96], {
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
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
          transform: `scale(${scaleOut.toFixed(4)})`,
          transformOrigin: 'center center'
        }}
      >
        {MOSAIC_S16.map((item, i) => {
          const sp = spring({
            frame: Math.max(0, f - i * 4.5),
            fps: FPS,
            config: { damping: 15, stiffness: 135, mass: 0.8 }
          });
          return (
            <div
              key={`mos-s16-${i}`}
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: 18,
                overflow: 'hidden',
                border: '2px solid rgba(244, 235, 221, 0.56)',
                boxSizing: 'border-box',
                boxShadow: '0 12px 28px rgba(27, 21, 18, 0.28)',
                transform: `scale(${(0.76 + 0.24 * sp).toFixed(4)})`,
                opacity: clamp01(sp * 1.15) * 0.9
              }}
            >
              <Siluet
                foto={item.foto}
                rasa={item.rasa}
                id={`s16-m-${i}`}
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
            'radial-gradient(ellipse 68% 36% at 50% 45%, rgba(27, 21, 18, 0.22) 0%, rgba(27, 21, 18, 0) 100%)'
        }}
      />
    </div>
  );
};

const S17: FC<{ p: number; f: number }> = ({ f }) => {
  const op = interpolate(f, [0, 10], [0, 1], CLAMP);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: op }}>
      <ProgressMemori
        aktifIndex={16}
        lokalP={1}
      />
      <div
        style={{
          position: 'absolute',
          left: 100,
          top: 178,
          width: 64,
          height: 64,
          borderRadius: '50%',
          backgroundColor: 'rgba(27, 21, 18, 0.42)',
          border: '1.5px solid rgba(244, 235, 221, 0.45)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <svg
          width={28}
          height={28}
          viewBox='0 0 24 24'
          fill='none'
          stroke={WARNA.kertas}
          strokeWidth={2.4}
          strokeLinecap='round'
        >
          <path d='M6 6l12 12M18 6L6 18' />
        </svg>
      </div>
    </div>
  );
};

export const HIASAN_S14_17: Partial<
  Record<string, FC<{ p: number; f: number }>>
> = {
  S14,
  S15,
  S16,
  S17
};
