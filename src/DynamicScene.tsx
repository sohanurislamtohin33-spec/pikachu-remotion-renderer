import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

// Scene 1: Anxious Character Waiting
const SceneOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sweat drop bouncing
  const sweatY = interpolate(Math.sin(frame * 0.2), [-1, 1], [0, 15]);
  
  // Eyes shifting left and right
  const eyeShift = Math.sin(frame * 0.3) * 5;

  // Character shaking from nervousness
  const shakeX = Math.sin(frame * 0.8) * 3;

  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a2e', justifyContent: 'center', alignItems: 'center' }}>
      {/* Title */}
      <h1
        style={{
          position: 'absolute',
          top: '80px',
          color: '#e94560',
          fontFamily: 'monospace',
          fontSize: '48px',
          textShadow: '2px 2px 0px #0f3460',
        }}
      >
        Waiting for 1 Minute like... ⏳
      </h1>

      {/* Character Container */}
      <div
        style={{
          transform: `translateX(${shakeX}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Sweat Drop */}
        <div
          style={{
            position: 'absolute',
            top: '-30px',
            left: '70px',
            transform: `translateY(${sweatY}px)`,
            width: '12px',
            height: '18px',
            backgroundColor: '#00f2fe',
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          }}
        />

        {/* Head */}
        <div
          style={{
            width: '180px',
            height: '180px',
            backgroundColor: '#f6d55c',
            borderRadius: '50%',
            position: 'relative',
            border: '6px solid #333',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Eyes */}
          <div style={{ display: 'flex', gap: '40px', transform: `translateX(${eyeShift}px)` }}>
            <div style={{ width: '24px', height: '24px', backgroundColor: '#333', borderRadius: '50%' }} />
            <div style={{ width: '24px', height: '24px', backgroundColor: '#333', borderRadius: '50%' }} />
          </div>

          {/* Nervous Mouth (Wavy line) */}
          <div
            style={{
              position: 'absolute',
              bottom: '40px',
              width: '50px',
              height: '10px',
              borderBottom: '5px solid #333',
              borderRadius: '50%',
            }}
          />
        </div>

        {/* Body */}
        <div
          style={{
            width: '120px',
            height: '140px',
            backgroundColor: '#ff6b6b',
            borderRadius: '30px 30px 0 0',
            border: '6px solid #333',
            borderBottom: 'none',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: Brain Glitching / Overthinking
const SceneTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Glitch effect offset
  const glitchOffset = frame % 5 === 0 ? Math.random() * 20 - 10 : 0;
  const scale = spring({
    frame,
    fps,
    config: { damping: 8 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f3460', justifyContent: 'center', alignItems: 'center' }}>
      <div
        style={{
          transform: `scale(${scale}) translate(${glitchOffset}px, 0)`,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '100px', marginBottom: '20px' }}>🤯</div>
        <h2
          style={{
            color: '#fff',
            fontFamily: 'monospace',
            fontSize: '56px',
            textShadow: '4px 4px 0px #e94560',
          }}
        >
          BRUH.EXE HAS STOPPED WORKING
        </h2>
        <p
          style={{
            color: '#00f2fe',
            fontFamily: 'monospace',
            fontSize: '28px',
            marginTop: '20px',
          }}
        >
          Thinking about why pizza is round in a square box...
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Scene 3: The Epic Finale / Mind Blown
const SceneThree: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 100], [1, 1.5], {
    extrapolateRight: 'clamp',
  });

  const rotation = interpolate(frame, [0, 100], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#ff6b6b',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Rotating Rays */}
      <div
        style={{
          position: 'absolute',
          width: '2000px',
          height: '2000px',
          background: 'conic-gradient(#ff6b6b, #f6d55c, #ff6b6b, #4ecdc4, #ff6b6b)',
          transform: `rotate(${rotation}deg)`,
          opacity: 0.3,
        }}
      />

      <div
        style={{
          transform: `scale(${zoom})`,
          textAlign: 'center',
          zIndex: 1,
        }}
      >
        <div style={{ fontSize: '120px' }}>😎</div>
        <h1
          style={{
            color: '#1a1a2e',
            fontFamily: 'monospace',
            fontSize: '64px',
            fontWeight: 'bold',
            backgroundColor: '#f6d55c',
            padding: '10px 30px',
            borderRadius: '20px',
            border: '6px solid #1a1a2e',
            boxShadow: '10px 10px 0px #1a1a2e',
          }}
        >
          MISSION: SURVIVED!
        </h1>
        <p
          style={{
            color: '#fff',
            fontFamily: 'monospace',
            fontSize: '32px',
            marginTop: '20px',
            textShadow: '2px 2px 0px #333',
          }}
        >
          That was definitely 1 minute... right? ⏱️
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Main Component (10 Seconds = 300 Frames total, split into 3 scenes of 100 frames)
export const DynamicScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={100}>
        <SceneOne />
      </Sequence>
      <Sequence from={100} durationInFrames={100}>
        <SceneTwo />
      </Sequence>
      <Sequence from={200} durationInFrames={100}>
        <SceneThree />
      </Sequence>
    </AbsoluteFill>
  );
};