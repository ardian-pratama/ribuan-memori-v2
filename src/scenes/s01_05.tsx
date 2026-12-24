import type { FC } from 'react';
import { Easing, interpolate, spring } from 'remotion';
import { IkonHati, IkonSampah } from '../components/Ikon';
import { ProgressMemori } from '../components/ProgressMemori';
import { Siluet } from '../components/Siluet';
import { FPS, WARNA } from '../data';
import type { Foto, Rasa } from '../data';
import { FONT_IOS } from '../design/tokens';

const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const
};

const POLAROID_S02: ReadonlyArray<{
  foto: Foto;
  rasa: Rasa;
  left: number;
  top: number;
  rot: number;
  delay: number;
}> = [
  { foto: 'berdua', rasa: 'tanya', left: 165, top: 315, rot: -6, delay: 0 },
  { foto: 'jendela', rasa: 'tanya', left: 385, top: 350, rot: 3, delay: 10 },
  { foto: 'apiUnggun', rasa: 'hangat', left: 565, top: 410, rot: 8, delay: 20 }
];

const S01: FC<{ p: number; f: number }> = ({ p, f }) => {
  const op = interpolate(f, [0, 12], [0, 1], {
    easing: Easing.out(Easing.quad),
    ...CLAMP
  });
  const dy = interpolate(f, [0, 14], [-18, 0], {
    easing: Easing.out(Easing.cubic),
    ...CLAMP
  });
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: op }}>
      <ProgressMemori
        aktifIndex={0}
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
          fill={WARNA.jingga}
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

const S02: FC<{ p: number; f: number }> = ({ f }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    {POLAROID_S02.map((card, i) => {
      const sp = spring({
        frame: Math.max(0, f - card.delay),
        fps: FPS,
        config: { damping: 14, stiffness: 120, mass: 0.9 }
      });
      const op = interpolate(f, [card.delay, card.delay + 8], [0, 1], CLAMP);
      const dropY = (1 - sp) * 60;
      const driftY = Math.sin((f + i * 21) * 0.06) * 4;
      return (
        <div
          key={`pol-s02-${card.foto}`}
          style={{
            position: 'absolute',
            left: card.left,
            top: card.top,
            width: 340,
            padding: '18px 18px 54px',
            backgroundColor: WARNA.kertas,
            borderRadius: 6,
            boxShadow: '0 22px 46px rgba(10, 6, 4, 0.45)',
            transform: `translateY(${(dropY + driftY).toFixed(2)}px) rotate(${card.rot}deg) scale(${(0.86 + 0.14 * sp).toFixed(4)})`,
            opacity: op,
            boxSizing: 'border-box'
          }}
        >
          <div
            style={{
              width: '100%',
              height: 330,
              overflow: 'hidden',
              borderRadius: 3,
              backgroundColor: WARNA.bg
            }}
          >
            <Siluet
              foto={card.foto}
              rasa={card.rasa}
              id={`s02-pol-${i}`}
            />
          </div>
        </div>
      );
    })}
  </div>
);

const S03: FC<{ p: number; f: number }> = ({ p }) => {
  const op = interpolate(p, [0, 1], [0, 0.65], {
    easing: Easing.inOut(Easing.quad),
    ...CLAMP
  });
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#888888',
        mixBlendMode: 'saturation',
        opacity: op
      }}
    />
  );
};

const S04: FC<{ p: number; f: number }> = ({ p }) => {
  const blur = interpolate(p, [0, 1 / 3], [18, 0], {
    easing: Easing.out(Easing.cubic),
    ...CLAMP
  });
  const reticleOp = interpolate(
    p,
    [0, 0.12, 0.45, 0.65],
    [0, 0.72, 0.72, 0],
    CLAMP
  );
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {blur > 0.1 ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backdropFilter: `blur(${blur.toFixed(2)}px)`,
            WebkitBackdropFilter: `blur(${blur.toFixed(2)}px)`
          }}
        />
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: 380,
          top: 660,
          width: 320,
          height: 320,
          border: `2px solid rgba(232, 155, 76, ${reticleOp.toFixed(3)})`,
          borderRadius: 6,
          transform: `scale(${interpolate(p, [0, 1 / 3], [1.18, 1.0], CLAMP).toFixed(3)})`,
          boxSizing: 'border-box'
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            width: 2,
            height: 18,
            backgroundColor: `rgba(232, 155, 76, ${reticleOp.toFixed(3)})`,
            transform: 'translateX(-50%)'
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 0,
            width: 2,
            height: 18,
            backgroundColor: `rgba(232, 155, 76, ${reticleOp.toFixed(3)})`,
            transform: 'translateX(-50%)'
          }}
        />
      </div>
    </div>
  );
};

const S05: FC<{ p: number; f: number }> = ({ f }) => {
  const op = interpolate(f, [0, 10], [0, 1], {
    easing: Easing.out(Easing.quad),
    ...CLAMP
  });
  const sp = spring({
    frame: f,
    fps: FPS,
    config: { damping: 14, stiffness: 150, mass: 0.8 }
  });
  const lineH = interpolate(f, [0, 16], [0, 520], {
    easing: Easing.out(Easing.cubic),
    ...CLAMP
  });
  const circleStyle = {
    width: 72,
    height: 72,
    borderRadius: '50%',
    backgroundColor: 'rgba(27, 21, 18, 0.56)',
    border: '1.5px solid rgba(244, 235, 221, 0.34)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  } as const;
  const labelStyle = {
    fontFamily: FONT_IOS,
    fontSize: 34,
    fontWeight: 600,
    color: WARNA.kertas,
    textShadow: '0 2px 12px rgba(27, 21, 18, 0.72)'
  } as const;

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: op }}>
      <div
        style={{
          position: 'absolute',
          left: 539,
          top: 170,
          width: 2,
          height: Math.min(500, lineH),
          background:
            'linear-gradient(180deg, rgba(244,235,221,0) 0%, rgba(244,235,221,0.72) 22%, rgba(244,235,221,0.5) 100%)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 539,
          bottom: 170,
          width: 2,
          height: Math.min(550, lineH),
          background:
            'linear-gradient(180deg, rgba(244,235,221,0.5) 0%, rgba(244,235,221,0.72) 78%, rgba(244,235,221,0) 100%)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 100,
          width: 440,
          top: 190,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          transform: `scale(${(0.85 + 0.15 * sp).toFixed(3)})`
        }}
      >
        <div style={circleStyle}>
          <IkonHati
            size={34}
            color={WARNA.bata}
          />
        </div>
        <span style={labelStyle}>Favorit</span>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 540,
          width: 440,
          top: 190,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          transform: `scale(${(0.85 + 0.15 * sp).toFixed(3)})`
        }}
      >
        <div style={circleStyle}>
          <IkonSampah
            size={32}
            color={WARNA.kertas}
          />
        </div>
        <span style={labelStyle}>Hapus</span>
      </div>
    </div>
  );
};

export const HIASAN_S01_05: Partial<
  Record<string, FC<{ p: number; f: number }>>
> = {
  S01,
  S02,
  S03,
  S04,
  S05
};
