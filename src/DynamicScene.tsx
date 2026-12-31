import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Sequence } from "remotion";
import React from "react";

export const DURATION_IN_FRAMES = 300; // ১০ সেকেন্ড (৩০ fps এ ৩০০ ফ্রেম)

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ব্যাকগ্রাউন্ড কালার চেঞ্জ অ্যানিমেশন
  const bgHue = interpolate(frame, [0, 300], [0, 360]);

  // মিম ক্যারেক্টার (বুলু ভাই) স্প্রিং এন্ট্রান্স
  const characterSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 8, stiffness: 100 },
  });

  // ডায়লগ ১ অ্যানিমেশন (০ - ৩ সেকেন্ড)
  const text1Opacity = interpolate(frame, [20, 40, 70, 90], [0, 1, 1, 0]);
  const text1Scale = interpolate(frame, [20, 40], [0.5, 1], { extrapolateRight: "clamp" });

  // ডায়লগ ২ অ্যানিমেশন (৩.৫ - ৭ সেকেন্ড)
  const text2Opacity = interpolate(frame, [110, 130, 190, 210], [0, 1, 1, 0]);
  const text2Y = interpolate(frame, [110, 130], [50, 0], { extrapolateRight: "clamp" });

  // টুইস্ট ডায়লগ (৭ - ১০ সেকেন্ড)
  const text3Opacity = interpolate(frame, [220, 240, 290], [0, 1, 1]);
  const shake = Math.sin(frame * 2) * (frame > 220 ? 5 : 0);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `hsl(${bgHue}, 70%, 85%)`,
        fontFamily: "'Hind Siliguri', 'Segoe UI', Tahoma, sans-serif",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* ফানি ইমোজি রেইন */}
      {Array.from({ length: 15 }).map((_, i) => {
        const x = (i * 73) % 1080;
        const y = (frame * (3 + (i % 5)) + i * 50) % 1080 - 100;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}px`,
              top: `${y}px`,
              fontSize: "40px",
              opacity: 0.6,
            }}
          >
            {i % 2 === 0 ? "😂" : "🤦‍♂️"}
          </div>
        );
      })}

      {/* মিম ক্যারেক্টার ইলাস্ট্রেশন (বুলু ভাই) */}
      <div
        style={{
          transform: `scale(${characterSpring}) translateY(${shake}px)`,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        {/* ফানি কার্টুন ফেস */}
        <div
          style={{
            width: "250px",
            height: "250px",
            backgroundColor: "#ffeaa7",
            borderRadius: "50%",
            border: "8px solid #2d3436",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0px 15px 0px rgba(0,0,0,0.2)",
            margin: "0 auto 30px auto",
            position: "relative",
          }}
        >
          {/* চোখ */}
          <div style={{ display: "flex", gap: "50px", marginBottom: "20px" }}>
            <div style={{ fontSize: "50px" }}>👀</div>
          </div>
          {/* বাঁকা মুখ / জিরো সাইজ স্মাইল */}
          <div
            style={{
              width: "80px",
              height: "30px",
              borderBottom: "6px solid #d63031",
              borderRadius: "50%",
            }}
          />
          {/* চশমা */}
          <div
            style={{
              position: "absolute",
              top: "75px",
              fontSize: "70px",
            }}
          >
            🕶️
          </div>
        </div>

        {/* ডায়লগ বক্স ১ */}
        <div
          style={{
            opacity: text1Opacity,
            transform: `scale(${text1Scale})`,
            position: "absolute",
            width: "800px",
            left: "140px",
            top: "100px",
            backgroundColor: "#ffffff",
            padding: "25px",
            borderRadius: "30px",
            border: "5px solid #2d3436",
            fontSize: "45px",
            fontWeight: "bold",
            color: "#2d3436",
            boxShadow: "0 10px 0 #2d3436",
          }}
        >
          বিয়ে করব না শপথ নিছি! 😎🔥
        </div>

        {/* ডায়লগ বক্স ২ */}
        <div
          style={{
            opacity: text2Opacity,
            transform: `translateY(${text2Y}px)`,
            position: "absolute",
            width: "800px",
            left: "140px",
            top: "100px",
            backgroundColor: "#ffeaa7",
            padding: "25px",
            borderRadius: "30px",
            border: "5px solid #2d3436",
            fontSize: "42px",
            fontWeight: "bold",
            color: "#d63031",
            boxShadow: "0 10px 0 #2d3436",
          }}
        >
          কিন্তু পাত্রীপক্ষের বয়স ১৯ আর গার্লফ্রেন্ডের ২১?! 🤔
        </div>

        {/* ডায়লগ বক্স ৩ (টুইস্ট) */}
        <div
          style={{
            opacity: text3Opacity,
            position: "absolute",
            width: "850px",
            left: "115px",
            top: "80px",
            backgroundColor: "#ff7675",
            padding: "30px",
            borderRadius: "30px",
            border: "6px solid #fff",
            fontSize: "50px",
            fontWeight: "900",
            color: "#fff",
            boxShadow: "0 15px 0 #2d3436",
            textShadow: "2px 2px 0px #000",
          }}
        >
          আরে বাবা! দুটোই তো মাইন্ডে খাপে খাপ! 🏃‍♂️💨
        </div>
      </div>

      {/* নিচে ফানি সাউন্ড ইফেক্ট টেক্সট */}
      <div
        style={{
          position: "absolute",
          bottom: "30px",
          fontSize: "30px",
          fontWeight: "bold",
          color: "#636e72",
          letterSpacing: "2px",
        }}
      >
        --- বাংলা ফানি মিমস ১০১ ---
      </div>
    </AbsoluteFill>
  );
};