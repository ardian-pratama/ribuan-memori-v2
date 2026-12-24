import type { FC } from 'react';
import { Easing, interpolate, spring } from 'remotion';
import { ProgressMemori } from '../components/ProgressMemori';
import { Siluet } from '../components/Siluet';
import { FPS, H, W, WARNA } from '../data';
import type { Foto, Rasa } from '../data';
import { FONT_IOS } from '../design/tokens';
import { beatPulse, frac, randSeed } from '../lib/utils';

const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const
};

const SPARKS_S11 = Array.from({ length: 44 }, (_, i) => ({
  xBase: 90 + randSeed(i * 11.7 + 1) * 900,
  speed: 140 + randSeed(i * 23.1 + 2) * 320,
  phase: randSeed(i * 31.3 + 3),
  size: 2.5 + randSeed(i * 41.9 + 4) * 5.0,
  swayAmp: 14 + randSeed(i * 53.7 + 5) * 32,
  swayFreq: 0.08 + randSeed(i * 67.3 + 6) * 0.14,
  warm: i % 3 === 0 ? '#FFD485' : WARNA.jingga
}));

const BOKEH_S11 = Array.from({ length: 14 }, (_, i) => ({
  x: 80 + randSeed(i * 71.1 + 9) * 920,
  y: 900 + randSeed(i * 83.7 + 11) * 650,
  r: 22 + randSeed(i * 97.3 + 13) * 44,
  speed: 38 + randSeed(i * 101.9 + 15) * 72,
  phase: randSeed(i * 113.1 + 17)
}));

const RUTE_PINS: ReadonlyArray<{
  x: number;
  y: number;
  foto: Foto;
  rasa: Rasa;
  tShow: number;
}> = [
  { x: 145, y: 615, foto: 'berdua', rasa: 'tanya', tShow: 0.08 },
  { x: 430, y: 385, foto: 'apiUnggun', rasa: 'hangat', tShow: 0.42 },
  { x: 725, y: 175, foto: 'jalan', rasa: 'ikhlas', tShow: 0.72 }
];

const bezierPoint = (
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number]
): [number, number] => {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1]
  ];
};

const SPEED_LINES_S13 = Array.from({ length: 58 }, (_, i) => ({
  angle: (i / 58) * Math.PI * 2 + (randSeed(i * 19.3) - 0.5) * 0.08,
  speed: 0.8 + randSeed(i * 29.7) * 1.4,
  phase: randSeed(i * 37.9),
  width: 1.5 + randSeed(i * 47.1) * 2.5,
  len: 140 + randSeed(i * 59.3) * 280
}));

const S10: FC<{ p: number; f: number }> = ({ p, f }) => {
  const op = interpolate(f, [0, 10], [0, 1], {
    easing: Easing.out(Easing.quad),
    ...CLAMP
  });
  const dy = interpolate(f, [0, 14], [-16, 0], {
    easing: Easing.out(Easing.cubic),
    ...CLAMP
  });
  const glow = 0.24 + beatPulse(650 + f) * 0.2;

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: op }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 90% 65% at 50% 25%, rgba(242, 183, 102, 0.65) 0%, rgba(232, 155, 76, 0.24) 45%, rgba(232, 155, 76, 0) 78%)',
          mixBlendMode: 'screen',
          opacity: glow
        }}
      />
      <ProgressMemori
        aktifIndex={9}
        lokalP={p}
      />
      <div
        style={{
          position: 'absolute',
          top: 184,
          left: 100,
          width: 880,
          transform: `translateY(${dy.toFixed(2)}px)`,
          display: 'flex',
          alignItems: 'center',
          gap: 12
        }}
      >
        <svg
          width={32}
          height={32}
          viewBox='0 0 24 24'
          fill={WARNA.kertas}
        >
          <path d='M12 2l2.1 6.9L21 11l-6.9 2.1L12 20l-2.1-6.9L3 11l6.9-2.1L12 2z' />
        </svg>
        <span
          style={{
            fontFamily: FONT_IOS,
            fontSize: 42,
            fontWeight: 700,
            color: WARNA.kertas,
            letterSpacing: '-0.02em',
            textShadow: '0 4px 18px rgba(27, 21, 18, 0.55)'
          }}
        >
          Kenangan
        </span>
      </div>
    </div>
  );
};

const S11: FC<{ p: number; f: number }> = ({ p, f }) => {
  const leakPulse =
    0.42 + Math.sin(f * 0.11) * 0.14 + beatPulse(735 + f) * 0.14;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 95% 75% at 18% 92%, rgba(255, 198, 120, 0.72) 0%, rgba(232, 155, 76, 0.34) 40%, rgba(232, 155, 76, 0) 76%)',
          mixBlendMode: 'screen',
          opacity: leakPulse
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(125deg, rgba(232, 155, 76, 0.28) 0%, rgba(232, 155, 76, 0) 48%)',
          mixBlendMode: 'screen',
          opacity: 0.65 + p * 0.2
        }}
      />
      {BOKEH_S11.map((b, i) => {
        const prog = frac(b.phase + (f / FPS) * (b.speed / 600));
        const by = 1580 - prog * 1260;
        const bx = b.x + Math.sin(f * 0.04 + i) * 24;
        return (
          <div
            key={`bk-s11-${i}`}
            style={{
              position: 'absolute',
              left: bx - b.r,
              top: by - b.r,
              width: b.r * 2,
              height: b.r * 2,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(255, 224, 156, 0.85) 0%, rgba(232, 155, 76, 0.32) 55%, rgba(232, 155, 76, 0) 100%)',
              opacity: Math.sin(prog * Math.PI) * 0.22
            }}
          />
        );
      })}
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{ position: 'absolute', inset: 0 }}
      >
        {SPARKS_S11.map((sp, i) => {
          const prog = frac(sp.phase + (f / FPS) * (sp.speed / 1200));
          const y = 1660 - prog * 1480;
          const x = sp.xBase + Math.sin(f * sp.swayFreq + i) * sp.swayAmp;
          return (
            <g
              key={`spk-s11-${i}`}
              opacity={Math.sin(prog * Math.PI) * 0.92}
            >
              <line
                x1={x}
                y1={y + sp.size * 2.8}
                x2={x}
                y2={y}
                stroke={sp.warm}
                strokeWidth={Math.max(1.2, sp.size * 0.4)}
                strokeLinecap='round'
                opacity={0.5}
              />
              <circle
                cx={x}
                cy={y}
                r={sp.size}
                fill={sp.warm}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const S12: FC<{ p: number; f: number }> = ({ p, f }) => {
  const cardSp = spring({
    frame: f,
    fps: FPS,
    config: { damping: 16, stiffness: 140, mass: 0.85 }
  });
  const routeP = interpolate(p, [0.04, 0.84], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    ...CLAMP
  });
  const [dotX, dotY] = bezierPoint(
    routeP,
    [145, 615],
    [270, 320],
    [585, 510],
    [725, 175]
  );
  const mapPath = 'M145 615 C270 320, 585 510, 725 175';

  return (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 530,
        width: 880,
        height: 860,
        borderRadius: 36,
        overflow: 'hidden',
        backgroundColor: '#EAE0D0',
        boxShadow: '0 26px 64px rgba(10, 6, 4, 0.5)',
        border: '2px solid rgba(244, 235, 221, 0.72)',
        transform: `translateY(${((1 - cardSp) * 44).toFixed(2)}px) scale(${(0.94 + 0.06 * cardSp).toFixed(4)})`,
        boxSizing: 'border-box'
      }}
    >
      <div
        style={{
          height: 84,
          padding: '0 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          borderBottom: '1px solid rgba(27, 21, 18, 0.1)',
          backgroundColor: 'rgba(244, 235, 221, 0.94)'
        }}
      >
        <svg
          width={26}
          height={26}
          viewBox='0 0 24 24'
          fill='none'
          stroke={WARNA.bata}
          strokeWidth={2.3}
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <path d='M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z' />
          <circle
            cx={12}
            cy={10.5}
            r={2.2}
            fill={WARNA.bata}
          />
        </svg>
        <span
          style={{
            fontFamily: FONT_IOS,
            fontSize: 36,
            fontWeight: 700,
            color: WARNA.bg,
            letterSpacing: '-0.02em'
          }}
        >
          Tempat
        </span>
      </div>
      <div style={{ position: 'relative', width: 880, height: 776 }}>
        <svg
          width={880}
          height={776}
          viewBox='0 0 880 776'
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <mask id='s12-route-mask'>
              <path
                d={mapPath}
                fill='none'
                stroke='#FFFFFF'
                strokeWidth={16}
                strokeLinecap='round'
                pathLength={100}
                strokeDasharray='100'
                strokeDashoffset={100 - routeP * 100}
              />
            </mask>
          </defs>
          <rect
            width={880}
            height={776}
            fill='#E6DAC6'
          />
          <path
            d='M-20 190 Q240 250 410 150 T900 220 V-20 H-20Z'
            fill='#DCE5D2'
            opacity={0.78}
          />
          <path
            d='M-20 560 Q280 480 510 610 T900 540 V790 H-20Z'
            fill='#DCD1BD'
          />
          <path
            d='M-20 420 Q190 360 360 490 T900 410'
            fill='none'
            stroke='#B7C8D4'
            strokeWidth={46}
            strokeLinecap='round'
            opacity={0.7}
          />
          <g
            stroke='rgba(255, 252, 245, 0.85)'
            strokeWidth={8}
            fill='none'
          >
            <path d='M0 130 L880 280' />
            <path d='M0 510 L880 350' />
            <path d='M180 0 L290 776' />
            <path d='M620 0 L540 776' />
            <path d='M0 680 L880 610' />
          </g>
          <path
            d={mapPath}
            fill='none'
            stroke={WARNA.bata}
            strokeWidth={7}
            strokeLinecap='round'
            strokeDasharray='14 14'
            mask='url(#s12-route-mask)'
          />
          <circle
            cx={dotX}
            cy={dotY}
            r={14}
            fill={WARNA.jingga}
            opacity={0.35}
          />
          <circle
            cx={dotX}
            cy={dotY}
            r={8}
            fill={WARNA.bata}
            stroke={WARNA.kertas}
            strokeWidth={3}
          />
        </svg>
        {RUTE_PINS.map((pin, idx) => {
          const pinSp = spring({
            frame: Math.max(0, f - pin.tShow * 74),
            fps: FPS,
            config: { damping: 11, stiffness: 165, mass: 0.7 }
          });
          if (p < pin.tShow) return null;
          return (
            <div
              key={`pin-s12-${idx}`}
              style={{
                position: 'absolute',
                left: pin.x,
                top: pin.y,
                transform: `translate(-50%, -95%) scale(${pinSp.toFixed(4)})`,
                transformOrigin: 'center bottom',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 20,
                  overflow: 'hidden',
                  border: `4px solid ${WARNA.kertas}`,
                  boxShadow: '0 10px 24px rgba(27, 21, 18, 0.36)',
                  backgroundColor: WARNA.bg
                }}
              >
                <Siluet
                  foto={pin.foto}
                  rasa={pin.rasa}
                  id={`s12-pin-${idx}`}
                />
              </div>
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '10px solid transparent',
                  borderRight: '10px solid transparent',
                  borderTop: `14px solid ${WARNA.kertas}`,
                  marginTop: -1
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

const S13: FC<{ p: number; f: number }> = ({ p, f }) => {
  const globalOp = interpolate(
    p,
    [0, 0.14, 0.9, 1],
    [0, 0.72, 0.85, 0.5],
    CLAMP
  );
  const cx = 540;
  const cy = 860;
  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ position: 'absolute', inset: 0, opacity: globalOp }}
    >
      {SPEED_LINES_S13.map((ln, i) => {
        const travel = frac(ln.phase + (f / FPS) * ln.speed * 1.15);
        const rStart = 210 + travel * 680;
        const rEnd = rStart + ln.len * (0.45 + travel * 0.7);
        return (
          <line
            key={`spd-s13-${i}`}
            x1={cx + Math.cos(ln.angle) * rStart}
            y1={cy + Math.sin(ln.angle) * rStart}
            x2={cx + Math.cos(ln.angle) * rEnd}
            y2={cy + Math.sin(ln.angle) * rEnd}
            stroke={i % 4 === 0 ? '#FFE2B3' : WARNA.kertas}
            strokeWidth={ln.width}
            strokeLinecap='round'
            opacity={Math.sin(travel * Math.PI) * 0.56}
          />
        );
      })}
    </svg>
  );
};

export const HIASAN_S10_13: Partial<
  Record<string, FC<{ p: number; f: number }>>
> = {
  S10,
  S11,
  S12,
  S13
};
