import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

export const DURATION_IN_FRAMES = 450;

// --- REUSABLE COMPONENTS ---

// Background component with blackboard and classroom feel
const ClassroomBackground: React.FC<{ sceneTitle: string }> = ({ sceneTitle }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#FFF8DC' }}>
      {/* Floor */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',           height: '400px',           backgroundColor: '#CD853F',           borderTop: '10px solid #8B4513',
        }}
      />
      {/* Blackboard */}
      <div
        style={{
          position: 'absolute',           top: '80px',           left: '90px',           width: '900px',           height: '500px',           backgroundColor: '#2F4F4F',           border: '15px solid #8B4513',           borderRadius: '10px',           display: 'flex',           justifyContent: 'center',           alignItems: 'center',           boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
        }}
      >
        <span
          style={{
            color: '#FFFFFF',             fontFamily: 'sans-serif',             fontSize: '36px',
            opacity: 0.8,
            fontWeight: 'bold',
          }}
        >
          {sceneTitle}
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Character: Teacher (Mr. Rahim)
const Teacher: React.FC<{
  frame: number;
  fps: number;
  isTalking: boolean;
  expression: 'angry' | 'shocked' | 'thinking';
}> = ({ frame, fps, isTalking, expression }) => {
  const blink = Math.sin(frame / 10) > 0.95 ? 0.1 : 1;
  const headBob = Math.sin(frame / 15) * 5;
  const handWave = Math.sin(frame / 10) * 15;

  return (
    <div
      style={{
        position: 'absolute',         left: '150px',         bottom: '300px',         width: '300px',         height: '700px',
        transform: `translateY(${headBob}px)`,
      }}
    >
      {/* Head */}
      <div
        style={{
          position: 'absolute',           top: '0px',           left: '75px',           width: '150px',           height: '180px',           backgroundColor: '#F5DEB3',           borderRadius: '75px',           border: '4px solid #333',
        }}
      >
        {/* Hair */}
        <div
          style={{
            position: 'absolute',             top: '-10px',             left: '10px',             width: '130px',             height: '50px',             backgroundColor: '#555',             borderTopLeftRadius: '75px',             borderTopRightRadius: '75px',
          }}
        />
        {/* Eyes */}
        <div
          style={{
            position: 'absolute',             top: '70px',             left: '30px',             width: '20px',
            height: `${20 * blink}px`,
            backgroundColor: '#333',             borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',             top: '70px',             right: '30px',             width: '20px',
            height: `${20 * blink}px`,
            backgroundColor: '#333',             borderRadius: '50%',
          }}
        />
        {/* Glasses */}
        <div
          style={{
            position: 'absolute',             top: '60px',             left: '20px',             width: '45px',             height: '40px',             border: '3px solid #333',             borderRadius: '5px',
          }}
        />
        <div
          style={{
            position: 'absolute',             top: '60px',             right: '20px',             width: '45px',             height: '40px',             border: '3px solid #333',             borderRadius: '5px',
          }}
        />
        {/* Eyebrows (Expression based) */}
        <div
          style={{
            position: 'absolute',             top: expression === 'angry' ? '50px' : '55px',             left: '25px',             width: '35px',             height: '8px',             backgroundColor: '#333',             transform: expression === 'angry' ? 'rotate(15deg)' : 'rotate(0deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',             top: expression === 'angry' ? '50px' : '55px',             right: '25px',             width: '35px',             height: '8px',             backgroundColor: '#333',             transform: expression === 'angry' ? 'rotate(-15deg)' : 'rotate(0deg)',
          }}
        />
        {/* Mouth */}
        <div
          style={{
            position: 'absolute',             bottom: '30px',             left: '55px',             width: '40px',             height: isTalking ? '25px' : '10px',             backgroundColor: isTalking ? '#8B0000' : '#333',             borderRadius: isTalking ? '20px' : '5px',
          }}
        />
      </div>

      {/* Body / Shirt */}
      <div
        style={{
          position: 'absolute',           top: '175px',           left: '50px',           width: '200px',           height: '250px',           backgroundColor: '#4682B4',           borderTopLeftRadius: '40px',           borderTopRightRadius: '40px',           border: '4px solid #333',
        }}
      >
        {/* Tie */}
        <div
          style={{
            position: 'absolute',             top: '0px',             left: '85px',             width: '30px',             height: '120px',             backgroundColor: '#B22222',             clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)',
          }}
        />
      </div>

      {/* Gesturing Arm */}
      <div
        style={{
          position: 'absolute',           top: '190px',           left: '220px',           width: '40px',           height: '150px',           backgroundColor: '#4682B4',           border: '4px solid #333',           borderRadius: '20px',           transformOrigin: 'top center',
          transform: `rotate(${handWave}deg)`,
        }}
      />
    </div>
  );
};

// Character: Student (Biltu)
const Student: React.FC<{
  frame: number;
  fps: number;
  isTalking: boolean;
  expression: 'confused' | 'smug' | 'happy';
}> = ({ frame, fps, isTalking, expression }) => {
  const blink = Math.sin(frame / 12) > 0.95 ? 0.1 : 1;
  const jump = expression === 'happy' ? Math.abs(Math.sin(frame / 5)) * 20 : 0;

  return (
    <div
      style={{
        position: 'absolute',         right: '150px',
        bottom: `${300 - jump}px`,
        width: '260px',         height: '600px',
      }}
    >
      {/* Head */}
      <div
        style={{
          position: 'absolute',           top: '20px',           left: '55px',           width: '130px',           height: '150px',           backgroundColor: '#FFE4C4',           borderRadius: '65px',           border: '4px solid #333',
        }}
      >
        {/* Spiky Hair */}
        <div
          style={{
            position: 'absolute',             top: '-20px',             left: '10px',             width: '110px',             height: '40px',             backgroundColor: '#8B4513',             clipPath: 'polygon(0% 100%, 20% 0%, 40% 60%, 60% 0%, 80% 60%, 100% 100%)',
          }}
        />
        {/* Eyes */}
        <div
          style={{
            position: 'absolute',             top: '60px',             left: '25px',             width: '16px',
            height: `${16 * blink}px`,
            backgroundColor: '#333',             borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',             top: '60px',             right: '25px',             width: '16px',
            height: `${16 * blink}px`,
            backgroundColor: '#333',             borderRadius: '50%',
          }}
        />
        {/* Mouth */}
        <div
          style={{
            position: 'absolute',             bottom: '25px',             left: '45px',             width: expression === 'smug' ? '30px' : '35px',             height: isTalking ? '20px' : '10px',             backgroundColor: isTalking ? '#8B0000' : '#333',             borderRadius: expression === 'smug' ? '0px 0px 20px 20px' : '10px',             transform: expression === 'smug' ? 'rotate(-10deg)' : 'rotate(0deg)',
          }}
        />
      </div>

      {/* Body / Uniform */}
      <div
        style={{
          position: 'absolute',           top: '165px',           left: '40px',           width: '160px',           height: '220px',           backgroundColor: '#FFFFFF',           borderTopLeftRadius: '30px',           borderTopRightRadius: '30px',           border: '4px solid #333',
        }}
      >
        {/* V-Neck Sweater / Vest */}
        <div
          style={{
            position: 'absolute',             top: '0px',             left: '30px',             width: '100px',             height: '150px',             backgroundColor: '#FF6347',             clipPath: 'polygon(0% 0%, 100% 0%, 50% 70%)',
          }}
        />
      </div>

      {/* Raised Arm */}
      <div
        style={{
          position: 'absolute',           top: '180px',           left: '-20px',           width: '35px',           height: '130px',           backgroundColor: '#FFE4C4',           border: '4px solid #333',           borderRadius: '20px',           transformOrigin: 'top right',           transform: expression === 'confused' ? 'rotate(-45deg)' : 'rotate(-15deg)',
        }}
      />
    </div>
  );
};

// Subtitle Box component for Bengali Dialogue
const SubtitleBox: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div
      style={{
        position: 'absolute',         bottom: '80px',         left: '50%',         transform: 'translateX(-50%)',         width: '900px',         padding: '20px',         backgroundColor: 'rgba(0, 0, 0, 0.8)',         borderRadius: '15px',         border: '3px solid #FFF',         textAlign: 'center',
      }}
    >
      <span
        style={{
          color: '#FFFF00',           fontFamily: 'sans-serif',           fontSize: '44px',           fontWeight: 'bold',           lineHeight: '1.4',
        }}
      >
        {text}
      </span>
    </div>
  );
};

// --- SCENE 1 (Frames 0 - 149) ---
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dialogue split timing approximation
  const isTeacherTalking = frame >= 0 && frame < 75;
  const isStudentTalking = frame >= 75 && frame < 150;

  let currentText = '';
  if (frame < 75) {
    currentText = 'শিক্ষক: বল, আইজাক নিউটন গাছের নিচে বসা ছিলেন কেন?';
  } else {
    currentText = 'ছাত্র: স্যার, ওয়াইফাই সিগন্যাল ভালো পাইতেছিল না হয়তো!';
  }

  // Camera zoom effect
  const zoom = interpolate(frame, [0, 149], [1, 1.05]);

  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}>
      <ClassroomBackground sceneTitle="পদার্থবিজ্ঞান ক্লাস" />
      <Teacher
        frame={frame}
        fps={fps}
        isTalking={isTeacherTalking}
        expression="angry"
      />
      <Student
        frame={frame}
        fps={fps}
        isTalking={isStudentTalking}
        expression="confused"
      />
      <SubtitleBox text={currentText} />
    </AbsoluteFill>
  );
};

// --- SCENE 2 (Frames 150 - 299) ---
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isTeacherTalking = frame >= 0 && frame < 75;
  const isStudentTalking = frame >= 75 && frame < 150;

  let currentText = '';
  if (frame < 75) {
    currentText = 'শিক্ষক: ওয়াইফাই?! নিউটনের আমলেই ওয়াইফাই পাইল কোথায় তুই?';
  } else {
    currentText = 'ছাত্র: আপনিই তো কইলেন স্যার, গাছের উপর থেকে আপেল পড়ছিল তো, ইন্টারনেট অফ থিংস!';
  }

  const pan = interpolate(frame, [0, 149], [0, -20]);

  return (
    <AbsoluteFill style={{ transform: `translateX(${pan}px)` }}>
      <ClassroomBackground sceneTitle="আজব লজিক!" />
      <Teacher
        frame={frame}
        fps={fps}
        isTalking={isTeacherTalking}
        expression="shocked"
      />
      <Student
        frame={frame}
        fps={fps}
        isTalking={isStudentTalking}
        expression="smug"
      />
      <SubtitleBox text={currentText} />
    </AbsoluteFill>
  );
};

// --- SCENE 3 (Frames 300 - 449) ---
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isTeacherTalking = frame >= 0 && frame < 75;
  const isStudentTalking = frame >= 75 && frame < 150;

  let currentText = '';
  if (frame < 75) {
    currentText = 'শিক্ষক: মাথা একদম নষ্ট করছিস তুই! আজকেই তোর মায়েরে স্কুলে ডাকব!';
  } else {
    currentText = 'ছাত্র: ডাকেন স্যার! আম্মুর মোবাইলেও তো এমবি শেষ, ফ্রি ফায়ার খেলতে পারব না!';
  }

  const zoomOut = interpolate(frame, [0, 149], [1.05, 1]);

  return (
    <AbsoluteFill style={{ transform: `scale(${zoomOut})`, transformOrigin: 'center center' }}>
      <ClassroomBackground sceneTitle="শেষ রক্ষা!" />
      <Teacher
        frame={frame}
        fps={fps}
        isTalking={isTeacherTalking}
        expression="angry"
      />
      <Student
        frame={frame}
        fps={fps}
        isTalking={isStudentTalking}
        expression="happy"
      />
      <SubtitleBox text={currentText} />
    </AbsoluteFill>
  );
};

// --- MAIN COMPONENT ---
export const DynamicScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      <Sequence from={0} durationInFrames={150}>
        <Scene1 />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <Scene2 />
      </Sequence>
      <Sequence from={300} durationInFrames={150}>
        <Scene3 />
      </Sequence>
    </AbsoluteFill>
  );
};