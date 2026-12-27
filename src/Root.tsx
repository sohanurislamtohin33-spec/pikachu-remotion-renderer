import React from 'react';
import { Composition, CalculateMetadataFunction } from 'remotion';
import {
  DynamicScene,
  DURATION_IN_FRAMES as SCENE_DEFAULT_FRAMES,
} from './DynamicScene';

export interface MainVideoProps {
  durationInSeconds?: number;
  durationInFrames?: number;
  fps?: number;
  width?: number;
  height?: number;
  title?: string;
  aspectRatio?: '16:9' | '9:16' | '1:1';
}

const DEFAULT_FPS = 30;
const MIN_SECONDS = 1;
const MAX_SECONDS = 3600; // ১ ঘণ্টা

function resolveResolution(
  aspectRatio: MainVideoProps['aspectRatio'],
  width?: number,
  height?: number
): { width: number; height: number } {
  if (typeof width === 'number' && typeof height === 'number' && width > 0 && height > 0) {
    return { width, height };
  }
  switch (aspectRatio) {
    case '9:16':
      return { width: 1080, height: 1920 };
    case '1:1':
      return { width: 1080, height: 1080 };
    case '16:9':
    default:
      return { width: 1280, height: 720 };
  }
}

const calculateMainVideoMetadata: CalculateMetadataFunction<MainVideoProps> = ({
  props,
}) => {
  const fps = Math.max(15, Math.min(60, Math.round(props.fps ?? DEFAULT_FPS)));
  const minFrames = MIN_SECONDS * fps;
  const maxFrames = MAX_SECONDS * fps;

  const rawFrames =
    typeof props.durationInFrames === 'number' &&
    Number.isFinite(props.durationInFrames) &&
    props.durationInFrames > 0
      ? Math.round(props.durationInFrames)
      : typeof props.durationInSeconds === 'number' &&
          Number.isFinite(props.durationInSeconds) &&
          props.durationInSeconds > 0
        ? Math.round(props.durationInSeconds * fps)
        : typeof SCENE_DEFAULT_FRAMES === 'number' &&
            Number.isFinite(SCENE_DEFAULT_FRAMES) &&
            SCENE_DEFAULT_FRAMES > 0
          ? Math.round(SCENE_DEFAULT_FRAMES)
          : 10 * fps;

  const durationInFrames = Math.max(minFrames, Math.min(maxFrames, rawFrames));
  const { width, height } = resolveResolution(props.aspectRatio, props.width, props.height);

  return {
    fps,
    durationInFrames,
    width,
    height,
    props: {
      ...props,
      fps,
      durationInFrames,
      durationInSeconds: Number((durationInFrames / fps).toFixed(2)),
      width,
      height,
    },
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainVideo"
      component={DynamicScene as React.ComponentType<Record<string, unknown>>}
      durationInFrames={300}
      fps={DEFAULT_FPS}
      width={1280}
      height={720}
      defaultProps={{
        durationInSeconds: 10,
        aspectRatio: '16:9',
        title: 'PIKACHU AI Story',
      }}
      calculateMetadata={calculateMainVideoMetadata}
    />
  );
};
