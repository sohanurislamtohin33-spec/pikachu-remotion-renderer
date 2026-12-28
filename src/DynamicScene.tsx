import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const DURATION_IN_FRAMES = 300; // 10s @ 30fps (render.yml ইনপুট অনুযায়ী override হতে পারে)

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 30), durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#121212',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
        fontFamily: 'sans-serif',
      }}
    >
      <Sequence from={0}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            transform: `scale(${0.85 + titleSpring * 0.15})`,
          }}
        >
          <div
            style={{
              padding: '10px 24px',
              borderRadius: 999,
              backgroundColor: '#EAB308',
              color: '#121212',
              fontWeight: 700,
              fontSize: 28,
              letterSpacing: 1,
            }}
          >
            PIKACHU AI • 2D SCENE
          </div>

          <div
            style={{
              color: '#F5F5F5',
              fontSize: 54,
              fontWeight: 800,
              textAlign: 'center',
              maxWidth: 1100,
            }}
          >
            Remotion Dynamic Renderer Ready
          </div>

          <div
            style={{
              width: 720,
              height: 14,
              borderRadius: 999,
              backgroundColor: '#252525',
              overflow: 'hidden',
              marginTop: 12,
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                backgroundColor: '#EAB308',
              }}
            />
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
