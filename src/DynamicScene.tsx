import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Sequence } from 'remotion';

export const DURATION_IN_FRAMES = 300;

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const scale = interpolate(frame, [0, 30], [0.5, 1], { extrapolate: 'clamp' });   const rotation = interpolate(frame, [0, 60], [-180, 0], { extrapolate: 'clamp' });   const opacity = interpolate(frame, [0, 15, 30], [0, 1, 1], { extrapolate: 'clamp' });
  
  const springConfig = {
    damping: 20,
    mass: 1,
    stiffness: 100,
  };
  
  const circleTranslateX = spring({
    frame,
    fps,
    config: springConfig,
  });
  
  const circleTranslateY = spring({
    frame: frame - 10,
    fps,
    config: springConfig,
  });
  
  const blur = interpolate(frame, [100, 150], [10, 0], { extrapolate: 'clamp' });
  
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }}>
      <Sequence from={0} durationInFrames={300}>
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: `radial-gradient(circle at 30% 30%, #ff6b6b, #ee5a5a)`,
            transform: `scale(${scale}) rotate(${rotation}deg)`,
            opacity: opacity,
            animationDelay: '0ms',
          }}>
            <div style={{
              position: 'absolute',               width: '60%',               height: '60%',               borderRadius: '50%',               background: 'rgba(255, 255, 255, 0.1)',
            }} />
            <div style={{
              position: 'absolute',               width: '40%',               height: '40%',               borderRadius: '50%',               background: 'rgba(255, 255, 255, 0.2)',
            }} />
          </div>
        </AbsoluteFill>
        
        <div style={{
          position: 'absolute',           left: '50%',           top: '50%',
          transform: `translate(${circleTranslateX * 100 - 50}%, ${circleTranslateY * 100 - 50}%)`,
        }}>
          <div style={{
            width: 80,
            height: 80,
            borderRadius: '50%',             background: 'linear-gradient(45deg, #00d2ff, #3c986f)',
            filter: `blur(${blur}px)`,
            opacity: 0.8,
          }} />
        </div>
        
        <AbsoluteFill style={{
          display: 'flex',           justifyContent: 'center',           alignItems: 'center',           pointerEvents: 'none',
        }}>
          <div style={{
            fontSize: 80,
            fontWeight: 'bold',             color: 'rgba(255, 255, 255, 0.9)',             textShadow: '0 0 20px rgba(255, 107, 107, 0.7)',             opacity: interpolate(frame, [200, 250, 280], [0, 1, 0], { extrapolate: 'clamp' }),
          }}>
            VOOM
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};