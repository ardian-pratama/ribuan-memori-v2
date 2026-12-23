import type { FC } from 'react';
import { AbsoluteFill, Easing, interpolate } from 'remotion';
import { WARNA } from '../data';
import type { Scene } from '../data';
import { beatPulse, clamp01 } from '../lib/utils';
import { HIASAN } from '../scenes';
import { Siluet } from './Siluet';

export const Adegan: FC<{ scene: Scene; absFrame: number; idSuffix: string }> = ({
  scene,
  absFrame,
  idSuffix,
}) => {
  const dur = Math.max(1, scene.to - scene.from);
  const f = absFrame - scene.from;
  const p = clamp01(f / dur);
  const e = Easing.inOut(Easing.quad)(p);
  const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

  const baseScale = interpolate(e, [0, 1], scene.s, clamp);
  const pulse = scene.rasa === 'hangat' ? beatPulse(absFrame) * 0.008 : 0;
  const scale = baseScale + pulse;
  const tx = interpolate(e, [0, 1], scene.x, clamp);
  const ty = interpolate(e, [0, 1], scene.y, clamp);
  const rot = interpolate(e, [0, 1], scene.r, clamp);
  const gAmp = interpolate(p, [0, 1], scene.goyang, clamp);
  const gx = gAmp * Math.sin(0.9 * f);
  const gy = gAmp * Math.cos(1.3 * f);

  const cardRadius = interpolate(scale, [0.96, 1.0], [48, 0], clamp);
  const isCard = scale < 0.999;

  const HiasanComp = HIASAN[scene.id];

  return (
    <AbsoluteFill style={{ backgroundColor: WARNA.bg, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${(tx + gx).toFixed(2)}px, ${(ty + gy).toFixed(2)}px) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(3)}deg)`,
          transformOrigin: 'center center',
          borderRadius: cardRadius,
          overflow: 'hidden',
          boxShadow: isCard ? '0 32px 84px rgba(0, 0, 0, 0.56)' : 'none',
        }}
      >
        <Siluet foto={scene.foto} rasa={scene.rasa} id={`${scene.id}-${idSuffix}`} />
      </div>

      {HiasanComp ? (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
          <HiasanComp p={p} f={f} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
