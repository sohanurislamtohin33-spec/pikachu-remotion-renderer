import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background gradient shift
  const bgHue = interpolate(frame, [0, 150], [220, 280]);

  // Title spring animation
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

  // Circle expansion animation
  const circleProgress = spring({
    frame: frame - 30,
    fps,
    config: {
      damping: 15,
    },
  });

  const circleScale = interpolate(circleProgress, [0, 1], [0, 1]);

  // Floating particles
  const particleY1 = Math.sin(frame / 10) * 15;
  const particleY2 = Math.cos(frame / 12) * 20;

  // Exit fade out for the last 30 frames (Total 150 frames = 5 seconds)
  const exitOpacity = interpolate(frame, [120, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `hsl(${bgHue}, 70%, 15%)`,
        fontFamily: 'Helvetica, Arial, sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        opacity: exitOpacity,
      }}
    >
      {/* Background Decorative Elements */}
      <div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
          transform: `scale(${circleScale * 1.5})`,
        }}
      />

      {/* Floating Shape 1 */}
      <div
        style={{
          position: 'absolute',
          top: '150px',
          left: '200px',
          width: '60px',
          height: '60px',
          backgroundColor: '#ff007f',
          borderRadius: '12px',
          transform: `translateY(${particleY1}px) rotate(${frame * 2}deg)`,
          boxShadow: '0 0 20px rgba(255, 0, 127, 0.6)',
        }}
      />

      {/* Floating Shape 2 */}
      <div
        style={{
          position: 'absolute',
          bottom: '150px',
          right: '250px',
          width: '80px',
          height: '80px',
          backgroundColor: '#00f0ff',
          borderRadius: '50%',
          transform: `translateY(${particleY2}px)`,
          boxShadow: '0 0 20px rgba(0, 240, 255, 0.6)',
        }}
      />

      {/* Center Pulsing Circle */}
      <div
        style={{
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `scale(${circleScale})`,
          boxShadow: '0 0 40px rgba(255, 255, 255, 0.5)',
          marginBottom: '30px',
        }}
      >
        <div
          style={{
            width: '140px',
            height: '140px',
            borderRadius: '50%',
            backgroundColor: `hsl(${bgHue}, 70%, 15%)`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: '#ffffff',
            fontSize: '32px',
            fontWeight: 'bold',
          }}
        >
          2D
        </div>
      </div>

      {/* Main Title */}
      <h1
        style={{
          color: '#ffffff',
          fontSize: '56px',
          fontWeight: 800,
          margin: 0,
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
          textShadow: '0 4px 15px rgba(0,0,0,0.4)',
        }}
      >
        Remotion অ্যানিমেশন
      </h1>

      {/* Subtitle with delayed fade-in */}
      <Sequence from={45}>
        <Subtitle />
      </Sequence>
    </AbsoluteFill>
  );
};

const Subtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subSpring = spring({
    frame,
    fps,
    config: {
      damping: 10,
    },
  });

  const subY = interpolate(subSpring, [0, 1], [30, 0]);
  const subOpacity = interpolate(subSpring, [0, 1], [0, 1]);

  return (
    <p
      style={{
        color: '#00f0ff',
        fontSize: '24px',
        fontWeight: 500,
        marginTop: '15px',
        letterSpacing: '2px',
        opacity: subOpacity,
        transform: `translateY(${subY}px)`,
      }}
    >
      ৫ সেকেন্ডের আকর্ষণীয় ভিডিও
    </p>
  );
};