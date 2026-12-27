import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

// ১ সেকেন্ডের ভিডিও (৩০ ফ্রেম @ 30fps)
export const DURATION_IN_FRAMES = 30;

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // স্কেল এবং অপাসিটি অ্যানিমেশন
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(spring({ frame, fps }), [0, 1], [50, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#1e1e2f',
        fontFamily: 'Helvetica, Arial, sans-serif',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          transform: `scale(${scale}) translateY(${translateY}px)`,
          opacity: opacity,
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            color: '#4f46e5',
            fontSize: '80px',
            margin: '0 0 20px 0',
            textShadow: '0 10px 20px rgba(0,0,0,0.3)',
          }}
        >
          ১ সেকেন্ড!
        </h1>
        <p
          style={{
            color: '#a5b4fc',
            fontSize: '32px',
            margin: 0,
          }}
        >
          Remotion 2D অ্যানিমেশন
        </p>
      </div>
    </AbsoluteFill>
  );
};
