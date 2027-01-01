import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

export const DURATION_IN_FRAMES = 1800; // ৬০ সেকেন্ড (৩০ fps এ)

// ব্যাকগ্রাউন্ড সিন কম্পোনেন্ট
const BackgroundScene: React.FC<{ sceneNum: number }> = ({ sceneNum }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor:
          sceneNum === 1
            ? '#87CEEB'
            : sceneNum === 2
            ? '#2E8B57'
            : sceneNum === 3
            ? '#FFD700'             : '#1E90FF',         justifyContent: 'center',         alignItems: 'center',
      }}
    >
      {/* সূর্য বা চাঁদ */}
      <div
        style={{
          position: 'absolute',           top: '50px',           right: '80px',           width: '100px',           height: '100px',           borderRadius: '50%',           backgroundColor: sceneNum === 4 ? '#FFFDD0' : '#FF4500',           boxShadow: '0 0 40px rgba(255, 69, 0, 0.6)',
        }}
      />
      {/* গ্রাউন্ড */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',           height: '150px',           backgroundColor: sceneNum === 2 ? '#228B22' : '#32CD32',           borderTop: '5px solid #006400',
        }}
      />
    </AbsoluteFill>
  );
};

// কার্টুন চরিত্র (মিটু ও বিড়াল)
const Character: React.FC<{ name: string; color: string; mood: string }> = ({
  name,
  color,
  mood,
}) => {
  return (
    <div
      style={{
        display: 'flex',         flexDirection: 'column',         alignItem: 'center',         position: 'relative',
      }}
    >
      {/* মাথা */}
      <div
        style={{
          width: '120px',           height: '120px',
          backgroundColor: color,
          borderRadius: '50%',           position: 'relative',           boxShadow: 'inset -10px -10px 0px rgba(0,0,0,0.1)',
        }}
      >
        {/* চোখ */}
        <div
          style={{
            position: 'absolute',             top: '40px',             left: '30px',             width: '15px',             height: '15px',             backgroundColor: '#000',             borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',             top: '40px',             right: '30px',             width: '15px',             height: '15px',             backgroundColor: '#000',             borderRadius: '50%',
          }}
        />
        {/* মুখ */}
        <div
          style={{
            position: 'absolute',             bottom: '30px',             left: '45px',             width: '30px',             height: mood === 'happy' ? '15px' : '10px',             backgroundColor: '#333',             borderBottomLeftRadius: mood === 'happy' ? '15px' : '0px',             borderBottomRightRadius: mood === 'happy' ? '15px' : '0px',             borderTopLeftRadius: mood === 'sad' ? '10px' : '0px',             borderTopRightRadius: mood === 'sad' ? '10px' : '0px',
          }}
        />
      </div>
      {/* শরীর */}
      <div
        style={{
          width: '100px',           height: '130px',
          backgroundColor: color,
          borderRadius: '40px 40px 20px 20px',           marginTop: '-10px',
        }}
      />
      {/* নাম */}
      <div
        style={{
          textAlign: 'center',           fontSize: '24px',           fontWeight: 'bold',           color: '#fff',           textShadow: '2px 2px 4px rgba(0,0,0,0.5)',           marginTop: '10px',
        }}
      >
        {name}
      </div>
    </div>
  );
};

// ডায়লগ বাবল কম্পোনেন্ট
const SpeechBubble: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div
      style={{
        position: 'absolute',         top: '100px',         backgroundColor: 'white',         padding: '20px 40px',         borderRadius: '30px',         fontSize: '32px',         fontWeight: 'bold',         color: '#333',         boxShadow: '0 10px 25px rgba(0,0,0,0.2)',         border: '4px solid #333',         maxWidth: '800px',         textAlign: 'center',
      }}
    >
      {text}
    </div>
  );
};

// সিন ১: মিটুর সাথে পরিচয় এবং বাগানে হাঁটা
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const xPos = interpolate(frame, [0, 450], [-200, 400], {
    extrapolateRight: 'clamp',
  });

  const bounce = Math.sin(frame / 5) * 10;

  return (
    <AbsoluteFill>
      <BackgroundScene sceneNum={1} />
      <div
        style={{
          position: 'absolute',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${xPos}px`,
          bottom: `${150 + bounce}px`,
        }}
      >
        <Character name="মিটু" color="#FF6347" mood="happy" />
      </div>
      {frame > 60 && <SpeechBubble text="কী সুন্দর একটা রোদ ঝলমলে দিন!" />}
    </AbsoluteFill>
  );
};

// সিন ২: বিড়ালের সাথে দেখা
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();

  const catSpring = spring({
    frame,
    fps: 30,
    config: { damping: 12 },
  });

  const scale = interpolate(catSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill>
      <BackgroundScene sceneNum={2} />
      <div
        style={{
          position: 'absolute',           left: '300px',           bottom: '150px',
        }}
      >
        <Character name="মিটু" color="#FF6347" mood="happy" />
      </div>
      <div
        style={{
          position: 'absolute',           right: '300px',           bottom: '150px',
          transform: `scale(${scale})`,
        }}
      >
        <Character name="বল্টু (বিড়াল)" color="#FFA500" mood="happy" />
      </div>
      {frame > 60 && (
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <SpeechBubble text="আরে বল্টু ভাই যে! কোথায় যাচ্ছো?" />
        </div>
      )}
    </AbsoluteFill>
  );
};

// সিন ৩: একসাথে মাছ ধরা বা খেলা
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();

  const jump = Math.abs(Math.sin(frame / 10)) * 50;

  return (
    <AbsoluteFill>
      <BackgroundScene sceneNum={3} />
      <div
        style={{
          position: 'absolute',           left: '400px',
          bottom: `${150 + jump}px`,
          display: 'flex',           gap: '50px',
        }}
      >
        <Character name="মিটু" color="#FF6347" mood="happy" />
        <Character name="বল্টু" color="#FFA500" mood="happy" />
      </div>
      {frame > 60 && (
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <SpeechBubble text="চলো আজ নদীর ধারে গিয়ে খেলি ও মাছ ধরি!" />
        </div>
      )}
    </AbsoluteFill>
  );
};

// সিন ৪: সন্ধ্যা ও বিদায়
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeOut = interpolate(frame, [350, 450], [1, 0], {
    extrapolateLeft: 'clamp',     extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <BackgroundScene sceneNum={4} />
      <div
        style={{
          position: 'absolute',           left: '500px',           bottom: '150px',           display: 'flex',           gap: '50px',
        }}
      >
        <Character name="মিটু" color="#FF6347" mood="happy" />
        <Character name="বল্টু" color="#FFA500" mood="happy" />
      </div>
      {frame > 60 && (
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <SpeechBubble text="সন্ধ্যা হয়ে এলো! আজ খুব মজা হলো, কাল আবার দেখা হবে!" />
        </div>
      )}
    </AbsoluteFill>
  );
};

// মেইন ডায়নামিক সিন কম্পোনেন্ট
export const DynamicScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000', fontFamily: 'sans-serif' }}>
      {/* সিন ১: ০ থেকে ৪৫০ ফ্রেম (১৫ সেকেন্ড) */}
      <Sequence from={0} durationInFrames={450}>
        <Scene1 />
      </Sequence>

      {/* সিন ২: ৪৫১ থেকে ৯০০ ফ্রেম (১৫ সেকেন্ড) */}
      <Sequence from={450} durationInFrames={450}>
        <Scene2 />
      </Sequence>

      {/* সিন ৩: ৯০১ থেকে ১৩৫০ ফ্রেম (১৫ সেকেন্ড) */}
      <Sequence from={900} durationInFrames={450}>
        <Scene3 />
      </Sequence>

      {/* সিন ৪: ১৩৫১ থেকে ১৮০০ ফ্রেম (১৫ সেকেন্ড) */}
      <Sequence from={1350} durationInFrames={450}>
        <Scene4 />
      </Sequence>
    </AbsoluteFill>
  );
};