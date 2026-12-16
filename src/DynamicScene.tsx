import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#121212', justifyContent: 'center', alignItems: 'center' }}>
      <h1 style={{ color: '#EAB308', fontSize: 70, opacity }}>PIKACHU AI VIDEO</h1>
    </AbsoluteFill>
  );
};
