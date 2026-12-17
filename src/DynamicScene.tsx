import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

// --- Reusable Kalu Character Component ---
const KaluCharacter: React.FC<{
  expression: 'happy' | 'shocked' | 'sneaky' | 'laughing' | 'confused';
  action: 'idle' | 'walking' | 'jumping' | 'running';
  frame: number;
}> = ({ expression, action, frame }) => {
  const bounce = action === 'jumping' ? Math.sin(frame * 0.4) * 40 : Math.sin(frame * 0.2) * 5;
  const walkOffset = action === 'walking' ? Math.sin(frame * 0.3) * 15 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 250 + bounce,
        left: 450 + walkOffset,
        width: 180,
        height: 320,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Head */}
      <div
        style={{
          width: 130,
          height: 130,
          backgroundColor: '#8D5524',
          borderRadius: '50%',
          position: 'relative',
          boxShadow: 'inset -8px -8px 0px rgba(0,0,0,0.15)',
        }}
      >
        {/* Hair tuft */}
        <div
          style={{
            position: 'absolute',
            top: -15,
            left: 50,
            width: 30,
            height: 30,
            backgroundColor: '#222',
            borderRadius: '50% 50% 0 0',
            transform: 'rotate(-20deg)',
          }}
        />

        {/* Eyes */}
        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 40, padding: '0 15px' }}>
          {expression === 'shocked' ? (
            <>
              <div style={{ width: 25, height: 25, backgroundColor: 'white', borderRadius: '50%', border: '3px solid black', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><div style={{ width: 8, height: 8, backgroundColor: 'black', borderRadius: '50%' }} /></div>
              <div style={{ width: 25, height: 25, backgroundColor: 'white', borderRadius: '50%', border: '3px solid black', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><div style={{ width: 8, height: 8, backgroundColor: 'black', borderRadius: '50%' }} /></div>
            </>
          ) : (
            <>
              <div style={{ width: 14, height: 14, backgroundColor: 'black', borderRadius: '50%' }} />
              <div style={{ width: 14, height: 14, backgroundColor: 'black', borderRadius: '50%' }} />
            </>
          )}
        </div>

        {/* Mouth */}
        <div
          style={{
            width: expression === 'shocked' ? 25 : 40,
            height: expression === 'shocked' ? 25 : 20,
            backgroundColor: expression === 'shocked' ? '#111' : '#b22222',
            borderRadius: expression === 'shocked' ? '50%' : '0 0 20px 20px',
            margin: '15px auto 0',
          }}
        />
      </div>

      {/* Body / Shirt */}
      <div
        style={{
          width: 110,
          height: 130,
          backgroundColor: '#FF4500',
          borderRadius: '25px 25px 10px 10px',
          position: 'relative',
        }}
      >
        {/* Yellow Smiley on Shirt */}
        <div
          style={{
            position: 'absolute',
            top: 40,
            left: 40,
            width: 30,
            height: 30,
            backgroundColor: '#FFD700',
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: 16,
            fontWeight: 'bold',
          }}
        >
          :)
        </div>
      </div>

      {/* Legs */}
      <div style={{ display: 'flex', gap: 20, marginTop: -5 }}>
        <div style={{ width: 22, height: 70, backgroundColor: '#1E90FF', borderRadius: 10, transform: `rotate(${walkOffset}deg)` }} />
        <div style={{ width: 22, height: 70, backgroundColor: '#1E90FF', borderRadius: 10, transform: `rotate(${-walkOffset}deg)` }} />
      </div>
    </div>
  );
};

// --- Subtitle / Caption Component ---
const Subtitle: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: 50,
        right: 50,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        color: '#FFD700',
        padding: '20px 30px',
        borderRadius: 20,
        textAlign: 'center',
        fontSize: 38,
        fontWeight: 'bold',
        fontFamily: 'sans-serif',
        boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
        border: '4px solid #FFF',
      }}
    >
      {text}
    </div>
  );
};

// --- Scene 1 (Frames 0-179) ---
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#87CEEB' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#228B22' }} />
      <KaluCharacter expression="sneaky" action="walking" frame={frame} />
      <Subtitle text="কালু আজ সকালবেলা একটা দারুণ বুদ্ধি আটল!" />
    </AbsoluteFill>
  );
};

// --- Scene 2 (Frames 180-359) ---
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#FFD1DC' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#8B4513' }} />
      <KaluCharacter expression="happy" action="jumping" frame={frame} />
      <Subtitle text="সে ঠিক করল আজ সে নিজেই রান্না করবে।" />
    </AbsoluteFill>
  );
};

// --- Scene 3 (Frames 360-539) ---
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#FFFACD' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#D2B48C' }} />
      <KaluCharacter expression="sneaky" action="walking" frame={frame} />
      <Subtitle text="রান্নাঘরে গিয়ে সে ফ্রিজ খুলল সন্তর্পণে।" />
    </AbsoluteFill>
  );
};

// --- Scene 4 (Frames 540-719) ---
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#E0FFFF' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#A0522D' }} />
      <KaluCharacter expression="shocked" action="idle" frame={frame} />
      <Subtitle text="আরে! মাছের প্লেট কোথায় গেল?!" />
    </AbsoluteFill>
  );
};

// --- Scene 5 (Frames 720-899) ---
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#F0E68C' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#556B2F' }} />
      <KaluCharacter expression="confused" action="walking" frame={frame} />
      <Subtitle text="মেঝেতে কার যেন পায়ের ছাপ দেখা যাচ্ছে।" />
    </AbsoluteFill>
  );
};

// --- Scene 6 (Frames 900-1079) ---
const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#E6E6FA' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#483D8B' }} />
      <KaluCharacter expression="sneaky" action="walking" frame={frame} />
      <Subtitle text="কালু পায়ের ছাপ ধরে এগোতে লাগল।" />
    </AbsoluteFill>
  );
};

// --- Scene 7 (Frames 1080-1259) ---
const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#FFC0CB' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#CD5C5C' }} />
      <KaluCharacter expression="shocked" action="jumping" frame={frame} />
      <Subtitle text="সোফার পেছনে ওটা কার লেজ নড়ছে?" />
    </AbsoluteFill>
  );
};

// --- Scene 8 (Frames 1260-1439) ---
const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#98FB98' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#2E8B57' }} />
      <KaluCharacter expression="laughing" action="jumping" frame={frame} />
      <Subtitle text="আহা ধরা পড়ে গেছে কুটুস বিড়াল!" />
    </AbsoluteFill>
  );
};

// --- Scene 9 (Frames 1440-1619) ---
const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4A460' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#8B4513' }} />
      <KaluCharacter expression="happy" action="idle" frame={frame} />
      <Subtitle text="বিড়ালছানাটা তখন মাছের কাঁটা খাচ্ছে মজা করে।" />
    </AbsoluteFill>
  );
};

// --- Scene 10 (Frames 1620-1799) ---
const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#D8BFD8' }}>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', height: 250, backgroundColor: '#4B0082' }} />
      <KaluCharacter expression="laughing" action="jumping" frame={frame} />
      <Subtitle text="কালুর কাণ্ডকারখানা দেখে সবাই হেসে কুটিপাটি!" />
    </AbsoluteFill>
  );
};

// --- Main Root Component ---
export const DynamicScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      <Sequence from={0} durationInFrames={180}>
        <Scene1 />
      </Sequence>
      <Sequence from={180} durationInFrames={180}>
        <Scene2 />
      </Sequence>
      <Sequence from={360} durationInFrames={180}>
        <Scene3 />
      </Sequence>
      <Sequence from={540} durationInFrames={180}>
        <Scene4 />
      </Sequence>
      <Sequence from={720} durationInFrames={180}>
        <Scene5 />
      </Sequence>
      <Sequence from={900} durationInFrames={180}>
        <Scene6 />
      </Sequence>
      <Sequence from={1080} durationInFrames={180}>
        <Scene7 />
      </Sequence>
      <Sequence from={1260} durationInFrames={180}>
        <Scene8 />
      </Sequence>
      <Sequence from={1440} durationInFrames={180}>
        <Scene9 />
      </Sequence>
      <Sequence from={1620} durationInFrames={180}>
        <Scene10 />
      </Sequence>
    </AbsoluteFill>
  );
};