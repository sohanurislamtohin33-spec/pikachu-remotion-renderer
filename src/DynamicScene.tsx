import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

// Scene 1: বাজার থেকে ফেরা ও রহস্য (Frames 0 - 60)
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const xRafiq = interpolate(frame, [0, 60], [-100, 350], {
    extrapolateRight: 'clamp',
  });
  const xFriend = interpolate(frame, [0, 60], [-180, 250], {
    extrapolateRight: 'clamp',
  });

  const bounce = Math.sin(frame * 0.3) * 10;

  return (
    <AbsoluteFill style={{ backgroundColor: '#A0E7E5', justifyContent: 'center', alignItems: 'center' }}>
      {/* Background Village Road */}
      <div style={{ position: 'absolute', bottom: 100, width: '100%', height: 200, backgroundColor: '#8B5A2B' }} />
      <div style={{ position: 'absolute', top: 50, left: 100, fontSize: 30 }}>🏡 🌴 ☀️</div>
      
      {/* Title */}
      <div style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 36, color: '#333' }}>
        দৃশ্য ১: বাজার থেকে ফেরা ও রহস্য
      </div>

      {/* Rafiq */}
      <div style={{ position: 'absolute', left: xRafiq, bottom: 120 + bounce, textAlign: 'center' }}>
        <div style={{ fontSize: 80 }}>🧑🏽</div>
        <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold', color: '#111' }}>রফিক</div>
      </div>

      {/* Friend */}
      <div style={{ position: 'absolute', left: xFriend, bottom: 120, textAlign: 'center' }}>
        <div style={{ fontSize: 80, transform: 'scaleX(-1)' }}>🤔</div>
        <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold', color: '#111' }}>বন্ধু</div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: অদৃশ্য জুতার দাবি (Frames 60 - 120)
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = spring({ frame, fps: 30, config: { damping: 10 } });

  return (
    <AbsoluteFill style={{ backgroundColor: '#B4FF9F', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 36, color: '#333' }}>
        দৃশ্য ২: অদৃশ্য জুতার দাবি!
      </div>

      <div style={{ display: 'flex', gap: 150, alignItems: 'center' }}>
        <div style={{ transform: `scale(${scale})`, textAlign: 'center' }}>
          <div style={{ fontSize: 100 }}>🧐</div>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 24 }}>"আমার অদৃশ্য জুতা দেখো!"</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 100 }}>🤷🏽‍♂️</div>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 24 }}>"কোথায় জুতা?"</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 3: কাদায় পা দেওয়া ও হাস্যকর যুক্তি (Frames 120 - 180)
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const drop = interpolate(frame, [120, 140], [-50, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#FBE7C6', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 36, color: '#333' }}>
        দৃশ্য ৩: কাদায় পা ও হাস্যকর যুক্তি
      </div>

      {/* Mud Puddle */}
      <div style={{ position: 'absolute', bottom: 120, width: 300, height: 60, backgroundColor: '#5c4033', borderRadius: '50%' }} />

      <div style={{ position: 'absolute', bottom: 130 + drop, textAlign: 'center' }}>
        <div style={{ fontSize: 100 }}>💥👞</div>
        <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 24, color: 'red' }}>প্যাচপ্যাচে কাদা!</div>
      </div>

      <div style={{ position: 'absolute', right: 200, bottom: 150, textAlign: 'center' }}>
        <div style={{ fontSize: 90 }}>🤣</div>
        <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 20 }}>হা হা হা!</div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 4: দোকানে গিয়ে আসল রহস্য ফাঁস (Frames 180 - 240)
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const move = interpolate(frame, [180, 240], [-50, 50]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#FFAEBC', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 36, color: '#333' }}>
        দৃশ্য ৪: দোকানে খোঁজ
      </div>

      <div style={{ display: 'flex', gap: 100, transform: `translateX(${move}px)` }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 90 }}>🗣️</div>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold' }}>বন্ধু</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 90 }}>🧑🏽‍🦱</div>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold' }}>দোকানদার: "সে তো জুতা কেনেইনি!"</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 5: পাঞ্চলাইন (কাদার ফটোশুট) (Frames 240 - 300)
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 0.8) * 5;

  return (
    <AbsoluteFill style={{ backgroundColor: '#DFCCF1', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 36, color: '#333' }}>
        দৃশ্য ৫: পাঞ্চলাইন (কাদার রাজা রফিক)
      </div>

      <div style={{ display: 'flex', gap: 120, alignItems: 'center' }}>
        <div style={{ textAlign: 'center', transform: `translateY(${shake}px)` }}>
          <div style={{ fontSize: 110 }}>🤎🤭</div>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 24 }}>কাদামাখা রফিক</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 110 }}>🤣🤣</div>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 'bold', fontSize: 24 }}>হাসতে হাসতে শেষ!</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const DynamicScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={60}>
        <Scene1 />
      </Sequence>
      <Sequence from={60} durationInFrames={60}>
        <Scene2 />
      </Sequence>
      <Sequence from={120} durationInFrames={60}>
        <Scene3 />
      </Sequence>
      <Sequence from={180} durationInFrames={60}>
        <Scene4 />
      </Sequence>
      <Sequence from={240} durationInFrames={60}>
        <Scene5 />
      </Sequence>
    </AbsoluteFill>
  );
};