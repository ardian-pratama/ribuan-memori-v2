import { useEffect, useState } from 'react';
import type { FC, ReactNode } from 'react';
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { Adegan } from './components/Adegan';
import { Lirik } from './components/Lirik';
import { AKHIR, KOREKSI, LRC_OFFSET, SCENES, SETENGAH, TOTAL, WARNA } from './data';
import type { Rasa } from './data';
import { EfekGlobal } from './fx/EfekGlobal';
import { renderTransisi } from './fx/Transisi';
import { parseLrc } from './lib/parseLrc';
import type { Baris } from './lib/parseLrc';
import { cariIndexScene, clamp01 } from './lib/utils';

export const Video: FC = () => {
  const frame = useCurrentFrame();
  const [lines, setLines] = useState<Baris[]>([]);
  const [lyricsHandle] = useState<number>(() => delayRender('lyrics'));

  useEffect(() => {
    let cancelled = false;
    fetch(staticFile('lyrics.lrc'))
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((src) => {
        if (!cancelled) {
          setLines(parseLrc(src, KOREKSI, LRC_OFFSET, AKHIR));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLines([]);
        }
      })
      .finally(() => {
        continueRender(lyricsHandle);
      });
    return () => {
      cancelled = true;
    };
  }, [lyricsHandle]);

  const idx = cariIndexScene(frame);
  const curr = SCENES[idx];
  const prev = idx > 0 ? SCENES[idx - 1] : null;
  const next = idx < SCENES.length - 1 ? SCENES[idx + 1] : null;

  let stageContent: ReactNode = <Adegan scene={curr} absFrame={frame} idSuffix="main" />;
  let activeRasa: Rasa = curr.rasa;

  if (next && curr.keluar !== 'tutup') {
    const half = SETENGAH[curr.keluar];
    const winStart = curr.to - half;
    const winEnd = curr.to + half;
    if (frame >= winStart && frame < winEnd) {
      const q = clamp01((frame - winStart) / (winEnd - winStart));
      activeRasa = q < 0.5 ? curr.rasa : next.rasa;
      stageContent = renderTransisi(curr, next, curr.keluar, q, frame);
    }
  } else if (prev && prev.keluar !== 'tutup') {
    const half = SETENGAH[prev.keluar];
    const winStart = curr.from - half;
    const winEnd = curr.from + half;
    if (frame >= winStart && frame < winEnd) {
      const q = clamp01((frame - winStart) / (winEnd - winStart));
      activeRasa = q < 0.5 ? prev.rasa : curr.rasa;
      stageContent = renderTransisi(prev, curr, prev.keluar, q, frame);
    }
  }

  const fadeOutEnd =
    curr.keluar === 'tutup'
      ? interpolate(frame, [TOTAL - SETENGAH.tutup, TOTAL - 1], [0, 1], {
          easing: Easing.inOut(Easing.quad),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: WARNA.bg, overflow: 'hidden' }}>
      <Audio src={staticFile('audio.mp3')} />
      {stageContent}
      <EfekGlobal rasa={activeRasa} frame={frame} />
      <Lirik frame={frame} lines={lines} />
      {fadeOutEnd > 0.001 ? (
        <AbsoluteFill
          style={{
            backgroundColor: WARNA.kertas,
            opacity: fadeOutEnd,
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
