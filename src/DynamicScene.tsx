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
  const bgHue = interpolate(frame, [0, 300], [220, 280]);

  // Title entrance spring
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // Floating circles animation
  const circle1Y = Math.sin(frame / 15) * 20;
  const circle2X = Math.cos(frame / 20) * 30;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `hsl(${bgHue}, 80%, 15%)`,
        fontFamily: 'Helvetica, Arial, sans-serif',
        overflow: 'hidden',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Background Decorative Elements */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '15%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.05)',
          transform: `translateY(${circle1Y}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          right: '10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(99, 102, 241, 0.15)',
          transform: `translateX(${circle2X}px)`,
        }}
      />

      {/* Scene 1: Intro (Frames 0 - 100) */}
      <Sequence from={0} durationInFrames={100}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            transform: `scale(${titleSpring})`,
          }}
        >
          <h1
            style={{
              fontSize: '64px',
              fontWeight: 800,
              margin: '0 0 20px 0',
              background: 'linear-gradient(to right, #60A5FA, #A78BFA)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 10px 30px rgba(0,0,0,0.3)',
            }}
          >
            ভিডিও এডিটিং ও অ্যানিমেশন
          </h1>
          <p
            style={{
              fontSize: '28px',
              color: '#93C5FD',
              margin: 0,
              opacity: interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            Remotion এবং React এর সাহায্যে তৈরি
          </p>
        </div>
      </Sequence>

      {/* Scene 2: Feature Highlight (Frames 100 - 200) */}
      <Sequence from={100} durationInFrames={100}>
        {(() => {
          const subFrame = frame - 100;
          const boxOpacity = interpolate(subFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
          const boxScale = spring({ frame: subFrame, fps, config: { damping: 15 } });

          return (
            <div
              style={{
                display: 'flex',
                gap: '40px',
                opacity: boxOpacity,
                transform: `scale(${boxScale})`,
              }}
            >
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  padding: '30px 50px',
                  borderRadius: '20px',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                  textAlign: 'center',
                }}
              >
                <h2 style={{ fontSize: '36px', color: '#34D399', margin: '0 0 10px 0' }}>ডাইনামিক</h2>
                <p style={{ fontSize: '20px', margin: 0, color: '#E5E7EB' }}>অটোমেটেড রেন্ডারিং</p>
              </div>

              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  padding: '30px 50px',
                  borderRadius: '20px',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                  textAlign: 'center',
                }}
              >
                <h2 style={{ fontSize: '36px', color: '#F472B6', margin: '0 0 10px 0' }}>স্মুথ</h2>
                <p style={{ fontSize: '20px', margin: 0, color: '#E5E7EB' }}>৬০ এফপিএস পারফরম্যান্স</p>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* Scene 3: Outro (Frames 200 - 300) */}
      <Sequence from={200} durationInFrames={100}>
        {(() => {
          const subFrame = frame - 200;
          const textY = interpolate(subFrame, [0, 20], [50, 0], { extrapolateRight: 'clamp' });
          const textOpacity = interpolate(subFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: `translateY(${textY}px)`,
                opacity: textOpacity,
              }}
            >
              <h2
                style={{
                  fontSize: '52px',
                  fontWeight: 'bold',
                  color: '#FBBF24',
                  margin: '0 0 15px 0',
                }}
              >
                ধন্যবাদ!
              </h2>
              <p
                style={{
                  fontSize: '24px',
                  color: '#D1D5DB',
                  margin: 0,
                }}
              >
                আপনার প্রজেক্ট সফলভাবে প্রস্তুত।
              </p>
            </div>
          );
        })()}
      </Sequence>
    </AbsoluteFill>
  );
};