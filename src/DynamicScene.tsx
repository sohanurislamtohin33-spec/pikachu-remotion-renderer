import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from "remotion";

export const DURATION_IN_FRAMES = 300;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

const Teacher = ({ scale = 1, glassesY = 0, eyeScale = 1, rotation = 0 }: {
  scale?: number;
  glassesY?: number;
  eyeScale?: number;
  rotation?: number;
}) => (
  <g transform={`translate(540, 600) scale(${scale}) rotate(${rotation})`}>
    {/* Body */}
    <rect x="-120" y="80" width="240" height="200" rx="30" fill="#2d3a4a" />
    <rect x="-100" y="100" width="200" height="80" rx="20" fill="#3a506b" />
    {/* Tie */}
    <path d="M0 180 L-15 240 L15 240 Z" fill="#e84545" />
    {/* Arms */}
    <rect x="-160" y="120" width="40" height="140" rx="20" fill="#2d3a4a" />
    <rect x="120" y="120" width="40" height="140" rx="20" fill="#2d3a4a" />
    {/* Hands */}
    <circle cx="-140" cy="260" r="25" fill="#d4a574" />
    <circle cx="140" cy="260" r="25" fill="#d4a574" />
    {/* Head */}
    <circle cx="0" cy="0" r="110" fill="#d4a574" />
    {/* Hair */}
    <path d="M-110,-50 Q0,-130 110,-50 Q80,-20 0,-10 Q-80,-20 -110,-50" fill="#1a1a2e" />
    {/* Ears */}
    <circle cx="-110" cy="-10" r="18" fill="#d4a574" />
    <circle cx="110" cy="-10" r="18" fill="#d4a574" />
    {/* Glasses */}
    <g transform={`translate(0, ${glassesY})`}>
      <circle cx="-40" cy="-20" r="35" fill="none" stroke="#1a1a2e" strokeWidth="4" />
      <circle cx="40" cy="-20" r="35" fill="none" stroke="#1a1a2e" strokeWidth="4" />
      <line x1="-5" y1="-20" x2="5" y2="-20" stroke="#1a1a2e" strokeWidth="4" />
    </g>
    {/* Eyes */}
    <g transform="scale(1, ${eyeScale})">
      <circle cx="-40" cy="-20" r="12" fill="#fff" />
      <circle cx="40" cy="-20" r="12" fill="#fff" />
      <circle cx="-40" cy="-20" r="6" fill="#1a1a2e" />
      <circle cx="40" cy="-20" r="6" fill="#1a1a2e" />
      <circle cx="-37" cy="-23" r="2" fill="#fff" />
      <circle cx="43" cy="-23" r="2" fill="#fff" />
    </g>
    {/* Eyebrows */}
    <line x1="-60" y1="-55" x2="-20" y2="-55" stroke="#1a1a2e" strokeWidth="4" strokeLinecap="round" />
    <line x1="20" y1="-55" x2="60" y2="-55" stroke="#1a1a2e" strokeWidth="4" strokeLinecap="round" />
    {/* Mouth */}
    <path d="M-25,30 Q0,45 25,30" fill="none" stroke="#1a1a2e" strokeWidth="4" strokeLinecap="round" />
    {/* Moustache */}
    <path d="M-50,45 Q0,55 50,45" fill="none" stroke="#1a1a2e" strokeWidth="5" strokeLinecap="round" />
  </g>
);

const Student = ({ scale = 1, handRaise = 0, confident = false }: {
  scale?: number;
  handRaise?: number;
  confident?: boolean;
}) => (
  <g transform={`translate(540, 1100) scale(${scale})`}>
    {/* Body */}
    <rect x="-90" y="60" width="180" height="180" rx="25" fill="#3a506b" />
    <rect x="-70" y="80" width="140" height="70" rx="15" fill="#5a7a9a" />
    {/* Collar */}
    <path d="M-70,80 L0,50 L70,80" fill="none" stroke="#fff" strokeWidth="3" />
    {/* Arms */}
    <rect x="-130" y="90" width="35" height="120" rx="15" fill="#3a506b" />
    <rect x="95" y="90" width="35" height="120" rx="15" fill="#3a506b" />
    {/* Hands */}
    <circle cx="-112" cy="210" r="20" fill="#d4a574" />
    <circle cx="112" cy="210" r="20" fill="#d4a574" />
    {/* Raised hand */}
    <g transform={`translate(-112, ${210 - handRaise})`}>
      <rect x="-15" y="-100" width="30" height="100" rx="10" fill="#3a506b" />
      <circle cx="0" cy="-100" r="20" fill="#d4a574" />
    </g>
    {/* Head */}
    <circle cx="0" cy="-30" r="90" fill="#d4a574" />
    {/* Hair */}
    <path d="M-90,-80 Q-40,-140 0,-120 Q40,-140 90,-80 Q60,-50 0,-60 Q-60,-50 -90,-80" fill="#2d1b1b" />
    {/* Ears */}
    <circle cx="-90" cy="-40" r="15" fill="#d4a574" />
    <circle cx="90" cy="-40" r="15" fill="#d4a574" />
    {/* Eyes */}
    <circle cx="-30" cy="-45" r="14" fill="#fff" />
    <circle cx="30" cy="-45" r="14" fill="#fff" />
    <circle cx="-30" cy="-45" r="7" fill="#1a1a2e" />
    <circle cx="30" cy="-45" r="7" fill="#1a1a2e" />
    <circle cx="-27" cy="-48" r="3" fill="#fff" />
    <circle cx="33" cy="-48" r="3" fill="#fff" />
    {/* Eyebrows */}
    <line x1="-50" y1="-70" x2="-10" y2={confident ? "-75" : "-70"} stroke="#2d1b1b" strokeWidth="3" strokeLinecap="round" />
    <line x1="10" y1={confident ? "-75" : "-70"} x2="50" y2="-70" stroke="#2d1b1b" strokeWidth="3" strokeLinecap="round" />
    {/* Mouth */}
    {confident ? (
      <path d="M-30,5 Q0,-5 30,5" fill="none" stroke="#1a1a2e" strokeWidth="4" strokeLinecap="round" />
    ) : (
      <path d="M-20,15 Q0,25 20,15" fill="none" stroke="#1a1a2e" strokeWidth="3" strokeLinecap="round" />
    )}
    {/* Cheeks */}
    <circle cx="-50" cy="-20" r="12" fill="#ffb3b3" opacity="0.3" />
    <circle cx="50" cy="-20" r="12" fill="#ffb3b3" opacity="0.3" />
  </g>
);

const Board = ({ x = 850, y = 200, scale = 1 }: { x?: number; y?: number; scale?: number }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <rect x="0" y="0" width="400" height="300" rx="10" fill="#1a2a1a" stroke="#2d4a2d" strokeWidth="4" />
    <rect x="10" y="10" width="380" height="280" rx="5" fill="#152515" />
    {/* Writing lines */}
    <g stroke="#4a8a4a" strokeWidth="2" opacity="0.6">
      <line x1="30" y1="50" x2="350" y2="50" />
      <line x1="30" y1="90" x2="280" y2="90" />
      <line x1="30" y1="130" x2="320" y2="130" />
      <line x1="30" y1="170" x2="200" y2="170" />
      <line x1="30" y1="210" x2="300" y2="210" />
    </g>
  </g>
);

const SpeechBubble = ({ x, y, text, tail = "down", width = 400, height = 140 }: {
  x: number;
  y: number;
  text: string;
  tail?: "down" | "up" | "left" | "right";
  width?: number;
  height?: number;
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <path
      d={tail === "down"
        ? `M${-width/2},0 H${width/2} V${-height} H${-width/2} Z M0,0 L15,-20 L-15,-20 Z`
        : tail === "up"
        ? `M${-width/2},0 H${width/2} V${height} H${-width/2} Z M0,0 L15,20 L-15,20 Z`
        : tail === "left"
        ? `M0,${-height/2} V${height/2} H${width} V${-height/2} Z M0,0 L20,15 L20,-15 Z`
        : `M0,${-height/2} V${height/2} H${-width} V${-height/2} Z M0,0 L-20,15 L-20,-15 Z`}
      fill="#fff"
      stroke="#2d3a4a"
      strokeWidth="3"
      filter="drop-shadow(0 4px 8px rgba(0,0,0,0.15))"
    />
    <text
      x="0"
      y={tail === "down" ? -height/2 + 25 : -height/2 + 25}
      textAnchor="middle"
      dominantBaseline="middle"
      fontFamily="'Noto Sans Bengali', 'Hind Siliguri', sans-serif"
      fontSize="28"
      fontWeight="600"
      fill="#1a1a2e"
      style={{ whiteSpace: "pre" }}
    >
      {text}
    </text>
  </g>
);

const ShockLines = ({ intensity }: { intensity: number }) => (
  <g opacity={intensity}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <line
        key={i}
        x1={120 * Math.cos((angle * Math.PI) / 180)}
        y1={120 * Math.sin((angle * Math.PI) / 180)}
        x2={180 * Math.cos((angle * Math.PI) / 180)}
        y2={180 * Math.sin((angle * Math.PI) / 180)}
        stroke="#ffd700"
        strokeWidth={4}
        strokeLinecap="round"
        opacity={intensity * 0.8}
      />
    ))}
  </g>
);

const Background = () => (
  <g>
    <rect width={WIDTH} height={HEIGHT} fill="url(#bgGrad)" />
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f8f9fa" />
        <stop offset="50%" stopColor="#e9ecef" />
        <stop offset="100%" stopColor="#dee2e6" />
      </linearGradient>
    </defs>
    {/* Floor */}
    <rect x="0" y={HEIGHT - 100} width={WIDTH} height={100} fill="#adb5bd" opacity="0.3" />
    {/* Window */}
    <rect x={800} y={100} width={200} height={300} rx="10" fill="#74c0fc" opacity="0.3" stroke="#4dabf7" strokeWidth="3" />
    <line x1={900} y1={100} x2={900} y2={400} stroke="#4dabf7" strokeWidth="3" />
    <line x1={800} y1={250} x2={1000} y2={250} stroke="#4dabf7" strokeWidth="3" />
  </g>
);

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene progress (0-1 per scene)
  const scene1Progress = interpolate(frame, [0, 99], [0, 1], { extrapolate: "clamp" });
  const scene2Progress = interpolate(frame, [100, 199], [0, 1], { extrapolate: "clamp" });
  const scene3Progress = interpolate(frame, [200, 299], [0, 1], { extrapolate: "clamp" });

  // Scene 1 animations
  const zoomIn1 = spring({ frame: frame, fps, config: "gentle" }, { from: 1, to: 1.15, startFrame: 0, endFrame: 99 });
  const teacherEntrance = spring({ frame: frame, fps, config: "stiff" }, { from: -200, to: 0, startFrame: 0, endFrame: 50 });
  const studentEntrance = spring({ frame: frame, fps, config: "stiff" }, { from: 200, to: 0, startFrame: 10, endFrame: 60 });
  const handRaise = spring({ frame: frame, fps, config: "wobbly" }, { from: 0, to: 120, startFrame: 30, endFrame: 80 });

  // Scene 2 animations
  const panToStudent = spring({ frame: frame, fps, config: "gentle" }, { from: 0, to: 1, startFrame: 100, endFrame: 130 });
  const studentConfident = spring({ frame: frame, fps, config: "stiff" }, { from: 0, to: 1, startFrame: 120, endFrame: 150 });
  const handLower = spring({ frame: frame, fps, config: "gentle" }, { from: 120, to: 0, startFrame: 110, endFrame: 140 });

  // Scene 3 animations
  const shockReaction = spring({ frame: frame, fps, config: "wobbly" }, { from: 0, to: 1, startFrame: 200, endFrame: 220 });
  const glassesDrop = spring({ frame: frame, fps, config: "wobbly" }, { from: 0, to: 15, startFrame: 210, endFrame: 240 });
  const eyeBulge = spring({ frame: frame, fps, config: "wobbly" }, { from: 1, to: 1.5, startFrame: 205, endFrame: 225 });
  const zoomOut3 = spring({ frame: frame, fps, config: "gentle" }, { from: 1.15, to: 0.9, startFrame: 200, endFrame: 260 });
  const headTilt = spring({ frame: frame, fps, config: "wobbly" }, { from: 0, to: -8, startFrame: 215, endFrame: 240 });

  // Speech visibility
  const showSpeech1 = frame >= 20 && frame <= 99;
  const showSpeech2 = frame >= 120 && frame <= 199;
  const showSpeech3 = frame >= 220 && frame <= 299;

  // Camera transform
  const cameraX = interpolate(panToStudent, [0, 1], [0, -150]);
  const cameraY = interpolate(panToStudent, [0, 1], [0, 200]);
  const cameraScale = zoomIn1 * zoomOut3;

  return (
    <AbsoluteFill style={{ background: "#f8f9fa" }}>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <defs>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.15" />
          </filter>
        </defs>
        <g
          transform={`translate(${WIDTH/2 + cameraX}, ${HEIGHT/2 + cameraY}) scale(${cameraScale}) translate(${-WIDTH/2}, ${-HEIGHT/2})`}
          filter="url(#shadow)"
        >
          <Background />
          <Board x={850 + teacherEntrance} y={200} />
          
          <Teacher
            scale={1}
            glassesY={glassesDrop}
            eyeScale={eyeBulge}
            rotation={headTilt}
            transform={`translate(${teacherEntrance}, 0)`}
          />
          
          <Student
            scale={1}
            handRaise={handRaise - handLower}
            confident={studentConfident > 0.5}
            transform={`translate(${studentEntrance}, 0)`}
          />
          
          {shockReaction > 0.1 && (
            <ShockLines intensity={shockReaction} transform="translate(540, 490)" />
          )}

          {showSpeech1 && (
            <SpeechBubble
              x={540 + teacherEntrance}
              y={350}
              text="বলো তো, সকালে\u00A0উঠে\u00A0সবার আগে\u00A0কী\u00A0করতে\u00A0হয়?"
              tail="down"
              width={480}
            />
          )}
          
          {showSpeech2 && (
            <SpeechBubble
              x={540 + studentEntrance}
              y={850}
              text="স্যার, অ্যালার্ম বন্ধ\u00A0করে\u00A0আরো\u00A0পাঁচ\u00A0মিনিট\u00A0ঘুমাতে\u00A0হয়!"
              tail="up"
              width={520}
            />
          )}
          
          {showSpeech3 && (
            <SpeechBubble
              x={540 + teacherEntrance}
              y={350}
              text="বাহ! দারুণ\u00A0সিলেবাস,\u00A0কাল\u00A0থেকে\u00A0তুই-ই\u00A0ক্লাস\u00A0নিবি!"
              tail="down"
              width={500}
            />
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};