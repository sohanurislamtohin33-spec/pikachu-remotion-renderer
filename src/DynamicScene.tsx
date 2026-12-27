import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

// ৫ সেকেন্ডের ভিডিও (১৫০ ফ্রেম @ 30fps)
export const DURATION_IN_FRAMES = 150;

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background gradient shift animation
  const bgHue = interpolate(frame, [0, 150], [220, 320]);

  // Title entrance using spring
  const titleSpring = spring({
    frame,
    fps,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  const titleScale = interpolate(titleSpring, [0, 1], [0.5, 1]);
  const titleOpacity = interpolate(titleSpring, [0, 1], [0, 1]);

  // Floating circles animation
  const circleY1 = Math.sin(frame / 15) * 20;
  const circleY2 = Math.cos(frame / 12) * 25;

  // Exit fade out for the whole scene (last 30 frames of 150 frames = 5 seconds)
  const fadeOut = interpolate(frame, [120, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `hsl(${bgHue}, 70%, 15%)`,
        fontFamily: 'Helvetica, Arial, sans-serif',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        opacity: fadeOut,
      }}
    >
      {/* Background Decorative Shapes */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '15%',
          width: 120,
          height: 120,
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          transform: `translateY(${circleY1}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '25%',
          right: '15%',
          width: 180,
          height: 180,
          borderRadius: '30%',
          backgroundColor: 'rgba(255, 100, 150, 0.15)',
          transform: `translateY(${circleY2}px) rotate(${frame}deg)`,
        }}
      />

      {/* Main Title Sequence */}
      <div
        style={{
          transform: `scale(${titleScale})`,
          opacity: titleOpacity,
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        <h1
          style={{
            color: '#ffffff',
            fontSize: '64px',
            fontWeight: 800,
            margin: '0 0 10px 0',
            textShadow: '0 10px 30px rgba(0,0,0,0.5)',
          }}
        >
          Remotion 2D Animation
        </h1>
        <p
          style={{
            color: '#ff9a9e',
            fontSize: '28px',
            fontWeight: 400,
            margin: 0,
            letterSpacing: '2px',
          }}
        >
          Dynamic React Video Generation
        </p>
      </div>

      {/* Subtitle / Counter appearing later */}
      <Sequence from={45}>
        <SubtitleComponent />
      </Sequence>
    </AbsoluteFill>
  );
};

const SubtitleComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideUp = spring({
    frame,
    fps,
    config: { damping: 15 },
  });

  const translateY = interpolate(slideUp, [0, 1], [50, 0]);
  const opacity = interpolate(slideUp, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '80px',
        transform: `translateY(${translateY}px)`,
        opacity,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        padding: '12px 30px',
        borderRadius: '30px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      <span
        style={{
          color: '#00f2fe',
          fontSize: '20px',
          fontWeight: 600,
        }}
      >
        ✨ 5 Second Smooth Motion Effect
      </span>
    </div>
  );
};
