import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";

export const DURATION_IN_FRAMES = 450;

// --- SHARED COMPONENTS & CHARACTERS ---

// Background component with a classroom theme
const ClassroomBackground: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#E3F2FD" }}>
      {/* Blackboard */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 100,
          width: 880,
          height: 600,
          backgroundColor: "#1B5E20",
          border: "16px solid #8D6E63",
          borderRadius: 12,
          boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ color: "#81C784", fontSize: 40, fontFamily: "sans-serif", opacity: 0.6 }}>
          2 + 2 = ? (Fish?)
        </div>
      </div>
      {/* Floor */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 400,
          backgroundColor: "#BCAAA4",
          borderTop: "8px solid #8D6E63",
        }}
      />
    </AbsoluteFill>
  );
};

// Teacher Character (Mature Male Design)
const Teacher: React.FC<{ expression: "normal" | "angry" | "shocked"; mouthOpen: boolean; frame: number }> = ({
  expression,
  mouthOpen,
  frame,
}) => {
  const blink = Math.sin(frame * 0.1) > 0.95 ? 0.1 : 1;

  return (
    <div style={{ position: "relative", width: 300, height: 600 }}>
      {/* Body */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 50,
          width: 200,
          height: 350,
          backgroundColor: "#3F51B5",
          borderRadius: "100px 100px 0 0",
        }}
      />
      {/* Head */}
      <div
        style={{
          position: "absolute",
          bottom: 300,
          left: 75,
          width: 150,
          height: 180,
          backgroundColor: "#FFCCBC",
          borderRadius: 75,
        }}
      >
        {/* Mustache */}
        <div
          style={{
            position: "absolute",
            bottom: 50,
            left: 45,
            width: 60,
            height: 20,
            backgroundColor: "#4E342E",
            borderRadius: "0 0 20px 20px",
          }}
        />
        {/* Eyes */}
        <div style={{ position: "absolute", top: 60, left: 30, display: "flex", gap: 50 }}>
          <div style={{ width: 15, height: 15 * blink, backgroundColor: "#000", borderRadius: "50%" }} />
          <div style={{ width: 15, height: 15 * blink, backgroundColor: "#000", borderRadius: "50%" }} />
        </div>
        {/* Eyebrows (Angry/Normal) */}
        {expression === "angry" && (
          <div
            style={{
              position: "absolute",
              top: 45,
              left: 25,
              width: 100,
              height: 10,
              backgroundColor: "#4E342E",
              transform: "rotate(10deg)",
            }}
          />
        )}
        {/* Mouth */}
        <div
          style={{
            position: "absolute",
            bottom: 30,
            left: 65,
            width: 20,
            height: mouthOpen ? 25 : 8,
            backgroundColor: "#D32F2F",
            borderRadius: mouthOpen ? "10px" : "4px",
          }}
        />
      </div>
      {/* Glasses */}
      <div
        style={{
          position: "absolute",
          bottom: 350,
          left: 80,
          width: 140,
          height: 50,
          border: "4px solid #333",
          borderRadius: 10,
        }}
      />
    </div>
  );
};

// Student Character (Playful Young Boy Design)
const Student: React.FC<{ expression: "normal" | "smug" | "happy"; mouthOpen: boolean; frame: number }> = ({
  expression,
  mouthOpen,
  frame,
}) => {
  const blink = Math.sin(frame * 0.15) > 0.9 ? 0.1 : 1;

  return (
    <div style={{ position: "relative", width: 250, height: 500 }}>
      {/* Body */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 50,
          width: 150,
          height: 280,
          backgroundColor: "#FF5722",
          borderRadius: "75px 75px 0 0",
        }}
      />
      {/* Head */}
      <div
        style={{
          position: "absolute",
          bottom: 250,
          left: 50,
          width: 130,
          height: 150,
          backgroundColor: "#FFE0B2",
          borderRadius: 65,
        }}
      >
        {/* Spiky Hair */}
        <div
          style={{
            position: "absolute",
            top: -20,
            left: 20,
            width: 90,
            height: 40,
            backgroundColor: "#795548",
            clipPath: "polygon(0% 100%, 20% 0%, 40% 60%, 60% 0%, 80% 60%, 100% 100%)",
          }}
        />
        {/* Eyes */}
        <div style={{ position: "absolute", top: 55, left: 25, display: "flex", gap: 40 }}>
          <div style={{ width: 12, height: 12 * blink, backgroundColor: "#000", borderRadius: "50%" }} />
          <div style={{ width: 12, height: 12 * blink, backgroundColor: "#000", borderRadius: "50%" }} />
        </div>
        {/* Mouth */}
        <div
          style={{
            position: "absolute",
            bottom: 30,
            left: expression === "smug" ? 60 : 50,
            width: expression === "smug" ? 30 : 25,
            height: mouthOpen ? 25 : 10,
            backgroundColor: "#C2185B",
            borderRadius: mouthOpen ? "12px" : "5px",
            transform: expression === "smug" ? "rotate(-10deg)" : "none",
          }}
        />
      </div>
    </div>
  );
};

// --- SCENE 1: FRAMES 0 - 149 (5 seconds) ---
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera zoom effect
  const zoom = interpolate(frame, [0, 150], [1, 1.1]);
  const mouthOpen = Math.floor(frame / 6) % 2 === 0;

  // Spring animation for teacher entry
  const teacherX = spring({
    frame,
    fps,
    config: { damping: 12 },
    from: -300,
    to: 100,
  });

  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}>
      <ClassroomBackground />

      {/* Teacher Position */}
      <div style={{ position: "absolute", bottom: 200, left: teacherX }}>
        <Teacher expression="angry" mouthOpen={mouthOpen} frame={frame} />
      </div>

      {/* Subtitle / Dialogue Box */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 50,
          right: 50,
          height: 120,
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          borderRadius: 20,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <div style={{ color: "#FFF", fontSize: 36, fontFamily: "sans-serif", textAlign: "center" }}>
          স্যার: বল্টু, বলো তো দেখি— পৃথিবী সূর্যের চারদিকে ঘোরে কেন?
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- SCENE 2: FRAMES 150 - 299 (5 seconds) ---
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const localFrame = frame - 150;
  const mouthOpen = Math.floor(localFrame / 6) % 2 === 0;

  // Camera pan effect
  const panX = interpolate(localFrame, [0, 150], [0, -100]);

  return (
    <AbsoluteFill style={{ transform: `translateX(${panX}px)` }}>
      <ClassroomBackground />

      {/* Teacher in background listening */}
      <div style={{ position: "absolute", bottom: 200, left: 50, opacity: 0.7 }}>
        <Teacher expression="normal" mouthOpen={false} frame={localFrame} />
      </div>

      {/* Student answering */}
      <div style={{ position: "absolute", bottom: 200, left: 600 }}>
        <Student expression="smug" mouthOpen={mouthOpen} frame={localFrame} />
      </div>

      {/* Subtitle / Dialogue Box */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 50,
          right: 50,
          height: 120,
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          borderRadius: 20,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <div style={{ color: "#FFEB3B", fontSize: 36, fontFamily: "sans-serif", textAlign: "center" }}>
          বল্টু: কারণ সূর্যকে দেখলে পৃথিবীর মাথা ঘুরে যায়, স্যার!
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- SCENE 3: FRAMES 300 - 449 (5 seconds) ---
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const localFrame = frame - 300;
  const mouthOpen = Math.floor(localFrame / 6) % 2 === 0;

  // Dramatic zoom in on teacher's reaction
  const zoom = interpolate(localFrame, [0, 150], [1, 1.25]);

  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "400px 1000px" }}>
      <ClassroomBackground />

      {/* Shocked Teacher */}
      <div style={{ position: "absolute", bottom: 200, left: 350 }}>
        <Teacher expression="angry" mouthOpen={mouthOpen} frame={localFrame} />
      </div>

      {/* Subtitle / Dialogue Box */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 50,
          right: 50,
          height: 120,
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          borderRadius: 20,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <div style={{ color: "#FF5252", fontSize: 36, fontFamily: "sans-serif", textAlign: "center" }}>
          স্যার: বের হয়ে যাও ক্লাস থেকে! একদম ফাজিল ছেলে!
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- MAIN EXPORT COMPONENT ---
export const DynamicScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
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