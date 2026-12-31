import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import React from "react";

export const DURATION_IN_FRAMES = 450; // ১৫ সেকেন্ড (৩০ fps এ)

// ব্যাকগ্রাউন্ড ডিজাইন
const Background: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a2e",
        background: "linear-gradient(135deg, #ff9933 0%, #ff3366 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* কিছু ফান ব্যাকগ্রাউন্ড এলিমেন্ট */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.15,
          backgroundImage:
            "radial-gradient(circle, white 10px, transparent 10px)",
          backgroundSize: "50px 50px",
        }}
      />
    </AbsoluteFill>
  );
};

// সিন ১: এলার্ম এবং ঘুম (০ - ৫ সেকেন্ড)
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bounce = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 100 },
  });

  const textOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Hind Siliguri', sans-serif",
      }}
    >
      <div
        style={{
          fontSize: "120px",
          transform: `scale(${bounce}) rotate(${Math.sin(frame * 0.5) * 15}deg)`,
          marginBottom: "30px",
        }}
      >
        ⏰
      </div>
      <div
        style={{
          opacity: textOpacity,
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          padding: "20px 40px",
          borderRadius: "20px",
          color: "#fff",
          fontSize: "50px",
          fontWeight: "bold",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        সকাল ৭:০০ টা: "আজ একদম সকাল সকাল উঠবো!" 🥱
      </div>
    </AbsoluteFill>
  );
};

// সিন ২: বাস্তব চিত্র (৫ - ১০ সেকেন্ড)
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideIn = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  const shake = Math.sin(frame * 0.8) * 10;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Hind Siliguri', sans-serif",
      }}
    >
      <div
        style={{
          fontSize: "120px",
          transform: `translateY(${interpolate(
            slideIn,
            [0, 1],
            [300, 0]
          )}px) translateX(${shake}px)`,
          marginBottom: "30px",
        }}
      >
        🛌💤
      </div>
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          padding: "20px 40px",
          borderRadius: "20px",
          color: "#ff3366",
          fontSize: "50px",
          fontWeight: "bold",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          transform: `scale(${slideIn})`,
        }}
      >
        বাস্তবতা: "আর মাত্র ৫ মিনিট প্লিজ!" 😴
      </div>
    </AbsoluteFill>
  );
};

// সিন ৩: টুইস্ট ও ফান পাঞ্চলাইন (১০ - ১৫ সেকেন্ড)
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = spring({
    frame,
    fps,
    config: { stiffness: 200, damping: 10 },
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Hind Siliguri', sans-serif",
      }}
    >
      <div
        style={{
          fontSize: "130px",
          transform: `scale(${zoom})`,
          marginBottom: "20px",
        }}
      >
        🏃‍♂️💨
      </div>
      <div
        style={{
          backgroundColor: "#000",
          color: "#00ffcc",
          padding: "25px 50px",
          borderRadius: "25px",
          fontSize: "55px",
          fontWeight: "bold",
          textAlign: "center",
          boxShadow: "0 15px 40px rgba(0,0,0,0.5)",
          border: "4px dashed #00ffcc",
          transform: `scale(${zoom})`,
        }}
      >
        আরে বেলা ১১ টা বেজে গেছে! 😱
      </div>
      <div
        style={{
          marginTop: "20px",
          color: "#fff",
          fontSize: "35px",
          backgroundColor: "rgba(0,0,0,0.5)",
          padding: "10px 20px",
          borderRadius: "10px",
        }}
      >
        গল্প সংক্ষেপ: প্রতিদিনের রোমান্স! 😂
      </div>
    </AbsoluteFill>
  );
};

export const DynamicScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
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