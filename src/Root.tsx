import type { FC } from 'react';
import { Composition } from 'remotion';
import './design/font';
import { FPS, H, TOTAL, W } from './data';
import { Video } from './Video';

export const Root: FC = () => (
  <Composition
    id="Video"
    component={Video}
    durationInFrames={TOTAL}
    fps={FPS}
    width={W}
    height={H}
  />
);
