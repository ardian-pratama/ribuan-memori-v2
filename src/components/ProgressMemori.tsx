import type { FC } from 'react';
import { SCENES, WARNA } from '../data';
import { clamp01 } from '../lib/utils';

export const ProgressMemori: FC<{ aktifIndex: number; lokalP: number }> = ({
  aktifIndex,
  lokalP
}) => (
  <div
    style={{
      position: 'absolute',
      top: 156,
      left: 100,
      width: 880,
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }}
  >
    {SCENES.map((scItem, i) => {
      const fill = i < aktifIndex ? 1 : i === aktifIndex ? clamp01(lokalP) : 0;
      return (
        <div
          key={`prog-${scItem.id}`}
          style={{
            flex: 1,
            height: 5,
            borderRadius: 999,
            backgroundColor: 'rgba(244, 235, 221, 0.28)',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              width: `${(fill * 100).toFixed(2)}%`,
              height: '100%',
              backgroundColor: WARNA.kertas,
              borderRadius: 999
            }}
          />
        </div>
      );
    })}
  </div>
);
