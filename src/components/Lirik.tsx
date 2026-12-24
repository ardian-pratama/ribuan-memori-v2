import type { FC } from 'react';
import { AbsoluteFill, Easing, interpolate, spring } from 'remotion';
import { FPS, SCENES, SETENGAH, WARNA } from '../data';
import type { Rasa } from '../data';
import { FONT_HAND } from '../design/tokens';
import {
  computeCardEnterStyle,
  computeCardExitStyle,
  computeCenterY,
  getLineRevealMetrics,
  getLyricAnchor
} from '../lib/lirikLayout';
import type { Baris } from '../lib/parseLrc';
import { beatPulse, cariIndexScene, clamp01, mixColor } from '../lib/utils';

const KartuLirik: FC<{
  baris: Baris;
  frame: number;
  size: number;
  centerY: number;
  rot: number;
  rasa: Rasa;
  cardOpacity: number;
  offsetX?: number;
  offsetY?: number;
  extraScale?: number;
  extraBlur?: number;
}> = ({
  baris,
  frame,
  size,
  centerY,
  rot,
  rasa,
  cardOpacity,
  offsetX = 0,
  offsetY = 0,
  extraScale = 1,
  extraBlur = 0
}) => {
  const sec = frame / FPS;
  const metrics = getLineRevealMetrics(baris, frame, size, rot);
  if (metrics.lines.length === 0 || cardOpacity <= 0.005) return null;

  const latestWordFrame =
    metrics.latestIdx >= 0 ? baris.words[metrics.latestIdx].t * FPS : frame;
  const prevBoxFrame = Math.max(0, latestWordFrame - 3);
  const prevMetrics =
    metrics.latestIdx > 0
      ? getLineRevealMetrics(baris, prevBoxFrame, size, rot)
      : metrics;

  const growP =
    metrics.latestIdx > 0
      ? spring({
          frame: Math.max(0, frame - (latestWordFrame - 2)),
          fps: FPS,
          config: { damping: 20, stiffness: 210, mass: 0.7 }
        })
      : 1;

  const clampedGrow = clamp01(growP);
  const smoothW = Math.max(
    metrics.cardW,
    Math.round(
      prevMetrics.cardW + (metrics.cardW - prevMetrics.cardW) * clampedGrow
    )
  );
  const smoothH = Math.max(
    metrics.cardH,
    Math.round(
      prevMetrics.cardH + (metrics.cardH - prevMetrics.cardH) * clampedGrow
    )
  );

  const beat = rasa === 'hangat' ? beatPulse(frame) * 0.012 : 0;
  const shakeX = rasa === 'pedih' ? Math.sin(frame * 0.85) * 1.4 : 0;
  const shakeY = rasa === 'pedih' ? Math.cos(frame * 1.15) * 1.0 : 0;
  const idleRot =
    rasa === 'tanya'
      ? Math.sin(frame * 0.055) * 0.28
      : rasa === 'ikhlas'
        ? Math.sin(frame * 0.04) * 0.18
        : 0;

  const firstWordFrame = baris.words[0].t * FPS;
  const enterP = spring({
    frame: Math.max(0, frame - (firstWordFrame - 2)),
    fps: FPS,
    config: { damping: 18, stiffness: 150, mass: 0.85 }
  });
  const introAlpha = interpolate(
    frame,
    [firstWordFrame - 2, firstWordFrame + 7],
    [0, 1],
    {
      easing: Easing.out(Easing.quad),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    }
  );
  const finalOpacity = clamp01(cardOpacity * introAlpha);
  const totalScale = (0.94 + 0.06 * enterP + beat) * extraScale;
  const wordGap = Math.round(size * 0.24);

  return (
    <div
      style={{
        position: 'absolute',
        left: 540,
        top: centerY,
        transform: `translate(-50%, -50%) translate(${offsetX + shakeX}px, ${offsetY + shakeY}px) rotate(${rot + idleRot}deg) scale(${totalScale})`,
        transformOrigin: 'center center',
        opacity: finalOpacity,
        filter: extraBlur > 0.05 ? `blur(${extraBlur.toFixed(2)}px)` : 'none',
        pointerEvents: 'none'
      }}
    >
      <div
        style={{
          minWidth: smoothW,
          minHeight: smoothH,
          paddingTop: metrics.padY,
          paddingBottom: metrics.padY,
          paddingLeft: metrics.padL,
          paddingRight: metrics.padR,
          backgroundColor: WARNA.kertas,
          borderRadius: 6,
          boxShadow:
            '0 18px 40px rgba(10, 6, 4, 0.44), 0 4px 12px rgba(10, 6, 4, 0.26), inset 0 0 0 1px rgba(27, 21, 18, 0.06)',
          backgroundImage:
            'linear-gradient(155deg, rgba(255, 252, 245, 0.55) 0%, rgba(244, 235, 221, 0) 58%, rgba(215, 196, 170, 0.28) 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: metrics.rowGap,
          boxSizing: 'border-box'
        }}
      >
        {metrics.lines.map((row, rowIdx) => (
          <div
            key={`ln-${baris.n}-${rowIdx}`}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'center',
              columnGap: wordGap,
              height: metrics.lineHeight,
              lineHeight: `${metrics.lineHeight}px`,
              whiteSpace: 'nowrap'
            }}
          >
            {row.words.map(word => {
              const localF = frame - word.t * FPS;
              const isActive = word.idx === metrics.latestIdx;
              const wAlpha = interpolate(localF, [-2, 6], [0, 1], {
                easing: Easing.out(Easing.quad),
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp'
              });
              const wSpring = spring({
                frame: Math.max(0, localF + 2),
                fps: FPS,
                config: { damping: 16, stiffness: 175, mass: 0.72 }
              });
              const wBlur = interpolate(localF, [-2, 5], [5, 0], {
                easing: Easing.out(Easing.quad),
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp'
              });
              const wY = (1 - wSpring) * 14;
              const wRot = (1 - wSpring) * (word.idx % 2 === 0 ? -3.2 : 2.6);
              const colorT = word.idx === metrics.latestIdx ? 0 : 1;
              const nextWordT = baris.words[word.idx + 1]?.t;
              const settleProgress =
                nextWordT !== undefined
                  ? interpolate(
                      sec,
                      [nextWordT - 0.14, nextWordT + 0.04],
                      [0, 1],
                      {
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp'
                      }
                    )
                  : colorT;
              const inkColor = isActive
                ? mixColor(WARNA.bata, WARNA.bg, settleProgress * 0.45)
                : mixColor(WARNA.bata, WARNA.bg, colorT);
              const underlineScale = isActive
                ? interpolate(localF, [0, 8], [0, 1], {
                    easing: Easing.out(Easing.cubic),
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                  })
                : 0;

              return (
                <span
                  key={`wd-${baris.n}-${word.idx}`}
                  style={{
                    position: 'relative',
                    display: 'inline-block',
                    fontFamily: FONT_HAND,
                    fontWeight: 700,
                    fontSize: size,
                    letterSpacing: '0.01em',
                    color: inkColor,
                    opacity: wAlpha,
                    transform: `translateY(${wY.toFixed(2)}px) rotate(${wRot.toFixed(2)}deg)`,
                    transformOrigin: 'left bottom',
                    filter:
                      wBlur > 0.15 ? `blur(${wBlur.toFixed(2)}px)` : 'none',
                    paddingRight: Math.round(size * 0.06)
                  }}
                >
                  {word.w}
                  {isActive && underlineScale > 0.02 ? (
                    <span
                      style={{
                        position: 'absolute',
                        left: -2,
                        right: Math.round(size * 0.04),
                        bottom: Math.round(size * 0.09),
                        height: 3.5,
                        borderRadius: 99,
                        backgroundColor: WARNA.bata,
                        opacity: 0.72 * (1 - settleProgress * 0.65),
                        transform: `scaleX(${underlineScale.toFixed(3)}) rotate(-0.8deg)`,
                        transformOrigin: 'left center'
                      }}
                    />
                  ) : null}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Lirik: FC<{ frame: number; lines: Baris[] }> = ({
  frame,
  lines
}) => {
  if (lines.length === 0) return null;
  const idx = cariIndexScene(frame);
  const curr = SCENES[idx];
  const prev = idx > 0 ? SCENES[idx - 1] : null;
  const next = idx < SCENES.length - 1 ? SCENES[idx + 1] : null;

  const findBaris = (n: number): Baris | undefined =>
    lines.find(l => l.n === n);
  const currBaris = findBaris(curr.baris);

  if (next) {
    const half = SETENGAH[curr.keluar];
    const start = curr.to - half;
    const end = curr.to + half;
    if (frame >= start && frame < end) {
      const q = clamp01((frame - start) / (end - start));
      const e = Easing.inOut(Easing.quad)(q);
      const nextBaris = findBaris(next.baris);

      if (curr.baris === next.baris && currBaris) {
        const aFrom = getLyricAnchor(curr);
        const aTo = getLyricAnchor(next);
        const size = aFrom.size + (aTo.size - aFrom.size) * e;
        const rot = aFrom.rot + (aTo.rot - aFrom.rot) * e;
        const mFrom = getLineRevealMetrics(
          currBaris,
          frame,
          aFrom.size,
          aFrom.rot
        );
        const mTo = getLineRevealMetrics(currBaris, frame, aTo.size, aTo.rot);
        const yFrom = computeCenterY(aFrom, mFrom.cardH);
        const yTo = computeCenterY(aTo, mTo.cardH);
        return (
          <AbsoluteFill style={{ pointerEvents: 'none' }}>
            <KartuLirik
              baris={currBaris}
              frame={frame}
              size={size}
              centerY={yFrom + (yTo - yFrom) * e}
              rot={rot}
              rasa={q < 0.5 ? curr.rasa : next.rasa}
              cardOpacity={1}
            />
          </AbsoluteFill>
        );
      }

      const aFrom = getLyricAnchor(curr);
      const aTo = getLyricAnchor(next);
      const exitStyle = computeCardExitStyle(curr.keluar, q);
      const enterStyle = computeCardEnterStyle(curr.keluar, q);

      return (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
          {currBaris ? (
            <KartuLirik
              baris={currBaris}
              frame={frame}
              size={aFrom.size}
              centerY={computeCenterY(
                aFrom,
                getLineRevealMetrics(currBaris, frame, aFrom.size, aFrom.rot)
                  .cardH
              )}
              rot={aFrom.rot}
              rasa={curr.rasa}
              cardOpacity={exitStyle.opacity}
              offsetX={exitStyle.dx}
              offsetY={exitStyle.dy}
              extraScale={exitStyle.scale}
              extraBlur={exitStyle.blur}
            />
          ) : null}
          {nextBaris ? (
            <KartuLirik
              baris={nextBaris}
              frame={frame}
              size={aTo.size}
              centerY={computeCenterY(
                aTo,
                getLineRevealMetrics(nextBaris, frame, aTo.size, aTo.rot).cardH
              )}
              rot={aTo.rot}
              rasa={next.rasa}
              cardOpacity={enterStyle.opacity}
              offsetX={enterStyle.dx}
              offsetY={enterStyle.dy}
              extraScale={enterStyle.scale}
              extraBlur={enterStyle.blur}
            />
          ) : null}
        </AbsoluteFill>
      );
    }
  }

  if (prev && prev.baris === curr.baris && currBaris) {
    const half = SETENGAH[prev.keluar];
    const start = curr.from - half;
    const end = curr.from + half;
    if (frame < end && frame >= start) {
      const q = clamp01((frame - start) / (end - start));
      const e = Easing.inOut(Easing.quad)(q);
      const aFrom = getLyricAnchor(prev);
      const aTo = getLyricAnchor(curr);
      const size = aFrom.size + (aTo.size - aFrom.size) * e;
      const rot = aFrom.rot + (aTo.rot - aFrom.rot) * e;
      const mFrom = getLineRevealMetrics(
        currBaris,
        frame,
        aFrom.size,
        aFrom.rot
      );
      const mTo = getLineRevealMetrics(currBaris, frame, aTo.size, aTo.rot);
      const centerY =
        computeCenterY(aFrom, mFrom.cardH) +
        (computeCenterY(aTo, mTo.cardH) - computeCenterY(aFrom, mFrom.cardH)) *
          e;
      return (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
          <KartuLirik
            baris={currBaris}
            frame={frame}
            size={size}
            centerY={centerY}
            rot={rot}
            rasa={curr.rasa}
            cardOpacity={1}
          />
        </AbsoluteFill>
      );
    }
  }

  if (!currBaris) return null;
  const anchor = getLyricAnchor(curr);
  const metrics = getLineRevealMetrics(
    currBaris,
    frame,
    anchor.size,
    anchor.rot
  );
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <KartuLirik
        baris={currBaris}
        frame={frame}
        size={anchor.size}
        centerY={computeCenterY(anchor, metrics.cardH)}
        rot={anchor.rot}
        rasa={curr.rasa}
        cardOpacity={1}
      />
    </AbsoluteFill>
  );
};
