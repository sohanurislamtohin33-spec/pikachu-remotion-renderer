import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Sequence } from "remotion";
import React from "react";

export const DURATION_IN_FRAMES = 300;

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background gradient animation
  const bgHue = interpolate(frame, [0, 300], [220, 280]);

  // Title entrance spring
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  const titleScale = interpolate(titleSpring, [0, 1], [0.5, 1]);
  const titleOpacity = interpolate(titleSpring, [0, 1], [0, 1]);

  // Floating elements animation
  const float1 = Math.sin(frame / 15) * 15;
  const float2 = Math.cos(frame / 12) * 20;

  // Progress bar width
  const progressWidth = interpolate(frame, [0, 300], [0, 100]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, hsl(${bgHue}, 80%, 15%), hsl(${bgHue + 40}, 90%, 5%))`,
        fontFamily: "Helvetica, Arial, sans-serif",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Background Decorative Circles */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "15%",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.03)",
          transform: `translateY(${float1}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "10%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.02)",
          transform: `translateY(${float2}px)`,
        }}
      />

      {/* Main Title Sequence */}
      <div
        style={{
          transform: `scale(${titleScale})`,
          opacity: titleOpacity,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontSize: "75px",
            color: "#ffffff",
            margin: "0 0 20px 0",
            fontWeight: 800,
            letterSpacing: "-1px",
            textShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          অ্যানিমেশন সম্পন্ন হলো
        </h1>
        <p
          style={{
            fontSize: "28px",
            color: "#a5b4fc",
            margin: 0,
            fontWeight: 400,
          }}
        >
          Remotion & TypeScript দিয়ে তৈরি ডায়নামিক দৃশ্য
        </p>
      </div>

      {/* Sub-sequence for delayed badge */}
      <Sequence from={60} durationInFrames={240}>
        {(() => {
          const badgeFrame = frame - 60;
          const badgeSpring = spring({ frame: badgeFrame, fps, config: { damping: 15 } });
          const badgeY = interpolate(badgeSpring, [0, 1], [50, 0]);
          const badgeOpacity = interpolate(badgeSpring, [0, 1], [0, 1]);

          return (
            <div
              style={{
                position: "absolute",
                bottom: "100px",
                transform: `translateY(${badgeY}px)`,
                opacity: badgeOpacity,
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                padding: "12px 30px",
                borderRadius: "50px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#ffffff",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              🚀 সম্পূর্ণ ভিডিও রেন্ডার প্রস্তুত
            </div>
          );
        })()}
      </Sequence>

      {/* Bottom Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "8px",
          width: `${progressWidth}%`,
          background: "linear-gradient(90deg, #6366f1, #a855f7, #ec4899)",
          boxShadow: "0 0 20px rgba(168, 85, 247, 0.8)",
        }}
      />
    </AbsoluteFill>
  );
};