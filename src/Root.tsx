import React from 'react';
import { Composition, CalculateMetadataFunction } from 'remotion';
import { DynamicScene, DURATION_IN_FRAMES as SCENE_DEFAULT_FRAMES } from './DynamicScene';

export interface MainVideoProps {
  durationInSeconds?: number;
  durationInFrames?: number;
  fps?: number;
  width?: number;
  height?: number;
}

const DEFAULT_FPS = 30;
const MIN_FRAMES = 30;        // ১ সেকেন্ড
const MAX_FRAMES = 30 * 180;   // সর্বোচ্চ ৩ মিনিট (GitHub Actions সেফটি লিমিট)

const calculateMainVideoMetadata: CalculateMetadataFunction<MainVideoProps> = ({
  props,
}) => {
  const fps = Math.max(1, Math.min(60, props.fps ?? DEFAULT_FPS));

  const rawFrames =
    typeof props.durationInFrames === 'number' && props.durationInFrames > 0
      ? props.durationInFrames
      : typeof props.durationInSeconds === 'number' && props.durationInSeconds > 0
        ? Math.round(props.durationInSeconds * fps)
        : typeof SCENE_DEFAULT_FRAMES === 'number' && SCENE_DEFAULT_FRAMES > 0
          ? SCENE_DEFAULT_FRAMES
          : 300; // ফলব্যাক: ১০ সেকেন্ড

  const durationInFrames = Math.max(MIN_FRAMES, Math.min(MAX_FRAMES, rawFrames));

  return {
    fps,
    durationInFrames,
    width: props.width ?? 1280,
    height: props.height ?? 720,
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
      }}
      calculateMetadata={calculateMainVideoMetadata}
    />
  );
};
