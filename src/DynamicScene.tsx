import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from "remotion";

export const DURATION_IN_FRAMES = 1800;

// Reusable Kalu Character Component with animation
const KaluCharacter: React.FC<{
  expression: "happy" | "shocked" | "sneaky" | "laughing";
  action: "idle" | "walk" | "jump" | "sneak";
  frame: number;
}> = ({ expression, action, frame }) => {
  const bounce = Math.sin(frame * 0.3) * (action === "walk" || action === "jump" ? 15 : 5);
  const armAngle = Math.sin(frame * 0.2) * 20;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `translateY(${bounce}px)`,
        position: "relative",
      }}
    >
      {/* Head */}
      <div
        style={{
          width: 140,
          height: 140,
          backgroundColor: "#ffdbac",
          borderRadius: "50%",
          position: "relative",
          border: "4px solid #333",
          boxShadow: "inset -10px -10px 0px rgba(0,0,0,0.1)",
        }}
      >
        {/* Hair tuft */}
        <div
          style={{
            position: "absolute",
            top: -15,
            left: "50%",
            transform: "translateX(-50%)",
            width: 30,
            height: 25,
            backgroundColor: "#333",
            borderRadius: "50% 50% 0 0",
          }}
        />
        {/* Eyes */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            paddingTop: 45,
            paddingLeft: 15,
            paddingRight: 15,
          }}
        >
          <div
            style={{
              width: expression === "shocked" ? 30 : 20,
              height: expression === "shocked" ? 30 : 20,
              backgroundColor: "#fff",
              borderRadius: "50%",
              border: "3px solid #333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                backgroundColor: "#333",
                borderRadius: "50%",
              }}
            />
          </div>
          <div
            style={{
              width: expression === "shocked" ? 30 : 20,
              height: expression === "shocked" ? 30 : 20,
              backgroundColor: "#fff",
              borderRadius: "50%",
              border: "3px solid #333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                backgroundColor: "#333",
                borderRadius: "50%",
              }}
            />
          </div>
        </div>
        {/* Mouth */}
        <div
          style={{
            width: expression === "laughing" ? 50 : 30,
            height: expression === "laughing" ? 30 : 15,
            backgroundColor: expression === "laughing" ? "#900" : "transparent",
            borderBottom: expression === "laughing" ? "none" : "4px solid #333",
            borderRadius: expression === "laughing" ? "0 0 25px 25px" : "0 0 15px 15px",
            margin: "15px auto 0 auto",
          }}
        />
      </div>

      {/* Body / Shirt */}
      <div
        style={{
          width: 120,
          height: 140,
          backgroundColor: "#ff5722",
          borderRadius: "30px 30px 10px 10px",
          border: "4px solid #333",
          borderTop: "none",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Arms */}
        <div
          style={{
            position: "absolute",
            left: -25,
            top: 10,
            width: 30,
            height: 80,
            backgroundColor: "#ffdbac",
            borderRadius: 15,
            border: "4px solid #333",
            transform: `rotate(${armAngle}deg)`,
            transformOrigin: "top center",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -25,
            top: 10,
            width: 30,
            height: 80,
            backgroundColor: "#ffdbac",
            borderRadius: 15,
            border: "4px solid #333",
            transform: `rotate(${-armAngle}deg)`,
            transformOrigin: "top center",
          }}
        />
      </div>

      {/* Legs */}
      <div style={{ display: "flex", gap: 20, marginTop: -5 }}>
        <div
          style={{
            width: 25,
            height: 70,
            backgroundColor: "#3f51b5",
            border: "4px solid #333",
            borderTop: "none",
            borderRadius: "0 0 10px 10px",
            transform: action === "walk" ? `rotate(${Math.sin(frame * 0.3) * 30}deg)` : "none",
          }}
        />
        <div
          style={{
            width: 25,
            height: 70,
            backgroundColor: "#3f51b5",
            border: "4px solid #333",
            borderTop: "none",
            borderRadius: "0 0 10px 10px",
            transform: action === "walk" ? `rotate(${-Math.sin(frame * 0.3) * 30}deg)` : "none",
          }}
        />
      </div>
    </div>
  );
};

// Subtitle Box component for Bengali text
const SubtitleBox: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 50,
        right: 50,
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        padding: "20px 30px",
        borderRadius: 20,
        border: "3px solid #ffeb3b",
        textAlign: "center",
        zIndex: 100,
      }}
    >
      <span
        style={{
          color: "#ffffff",
          fontSize: 38,
          fontWeight: "bold",
          fontFamily: "sans-serif",
          textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
        }}
      >
        {text}
      </span>
    </div>
  );
};

// Scene 1: Frames 0–179
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const xPos = interpolate(frame, [0, 179], [-100, 200]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#87CEEB", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 400, left: xPos }}>
        <KaluCharacter expression="happy" action="walk" frame={frame} />
      </div>
      <SubtitleBox text="কালু আজ সকাল সকাল একটা দারুণ বুদ্ধি এঁটে ফেলল!" />
    </AbsoluteFill>
  );
};

// Scene 2: Frames 180–359
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 179], [1, 1.1]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#A29bfe", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 350,
          left: 350,
          transform: `scale(${scale})`,
        }}
      >
        <KaluCharacter expression="sneaky" action="sneak" frame={frame} />
      </div>
      <SubtitleBox text="সে চুপিচুপি রান্নাঘরের দিকে এগোতে লাগল।" />
    </AbsoluteFill>
  );
};

// Scene 3: Frames 360–539
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffeaa7", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 380, left: 420 }}>
        <KaluCharacter expression="shocked" action="idle" frame={frame} />
      </div>
      <SubtitleBox text="আহা! টেবিলে রাখা রয়েছে সেই সুস্বাদু মিষ্টির বয়াম!" />
    </AbsoluteFill>
  );
};

// Scene 4: Frames 540–719
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const jumpY = Math.abs(Math.sin(frame * 0.2)) * -80;
  return (
    <AbsoluteFill style={{ backgroundColor: "#55efc4", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 400 + jumpY, left: 420 }}>
        <KaluCharacter expression="happy" action="jump" frame={frame} />
      </div>
      <SubtitleBox text="কালু এক লাফে পৌঁছে গেল বয়ামের ঠিক সামনে।" />
    </AbsoluteFill>
  );
};

// Scene 5: Frames 720–899
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 0.8) * 10;
  return (
    <AbsoluteFill style={{ backgroundColor: "#fab1a0", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 380 + shake, left: 420 + shake }}>
        <KaluCharacter expression="shocked" action="idle" frame={frame} />
      </div>
      <SubtitleBox text="কিন্তু ওরে বাবা! বয়ামের ঢাকনাটা যে ভীষণ শক্ত!" />
    </AbsoluteFill>
  );
};

// Scene 6: Frames 900–1079
const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const rotate = interpolate(frame, [0, 179], [0, 360]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#74b9ff", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 420,
          transform: `rotate(${rotate}deg)`,
        }}
      >
        <KaluCharacter expression="sneaky" action="walk" frame={frame} />
      </div>
      <SubtitleBox text="সে দুই হাত দিয়ে জোরে ঝাঁকাতে শুরু করল বয়ামটাকে।" />
    </AbsoluteFill>
  );
};

// Scene 7: Frames 1080–1259
const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const fallY = interpolate(frame, [0, 50], [0, 300], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffeaa7", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 300 + fallY, left: 420 }}>
        <KaluCharacter expression="shocked" action="jump" frame={frame} />
      </div>
      <SubtitleBox text="হঠাৎ হড়কে গেল কালুর পা, আর সে সটান উল্টে পড়ল!" />
    </AbsoluteFill>
  );
};

// Scene 8: Frames 1260–1439
const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#ff7675", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 420, left: 420 }}>
        <KaluCharacter expression="shocked" action="idle" frame={frame} />
      </div>
      <SubtitleBox text="মিষ্টির পরিবর্তে তার মাথায় এসে পড়ল এক বালতি ময়দা!" />
    </AbsoluteFill>
  );
};

// Scene 9: Frames 1440–1619
const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = spring({ frame, fps: 30, config: { damping: 12 } });
  return (
    <AbsoluteFill style={{ backgroundColor: "#fdcb6e", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 420,
          transform: `scale(${scale})`,
        }}
      >
        <KaluCharacter expression="laughing" action="idle" frame={frame} />
      </div>
      <SubtitleBox text="নিজেকে আয়নায় দেখে কালু নিজেই হেসেই কূল পেল না।" />
    </AbsoluteFill>
  );
};

// Scene 10: Frames 1620–1799
const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.2) * 0.05;
  return (
    <AbsoluteFill style={{ backgroundColor: "#00b894", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 420,
          transform: `scale(${pulse})`,
        }}
      >
        <KaluCharacter expression="laughing" action="jump" frame={frame} />
      </div>
      <SubtitleBox text="এভাবেই শেষ হলো কালুর আজকের মজার কান্ড!" />
    </AbsoluteFill>
  );
};

export const DynamicScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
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