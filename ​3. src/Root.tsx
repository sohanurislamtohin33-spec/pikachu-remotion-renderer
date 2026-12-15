import React from 'react';
import { Composition } from 'remotion';
import { DynamicScene } from './DynamicScene';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainVideo"
      component={DynamicScene}
      durationInFrames={300}
      fps={30}
      width={1280}
      height={720}
    />
  );
};
