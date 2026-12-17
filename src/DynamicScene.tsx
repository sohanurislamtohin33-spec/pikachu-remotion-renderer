import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import React from "react";

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cinematic zoom and pan (Vertical 9:16 aspect ratio simulation inside 1280x720 canvas or framed)
  // Let's center a 9:16 vertical view (width: 405, height: 720) inside the 1280x720 canvas for professional presentation
  const zoom = interpolate(frame, [0, 300], [1, 1.15]);
  
  // Night sky gradient and moon
  const moonX = interpolate(frame, [0, 300], [200, 250]);
  
  // Thief Kalu walking/sneaking in from left to center
  const kaluX = interpolate(frame, [0, 120], [-100, 50], { extrapolateRight: "clamp" });
  const isSneaking = frame <= 120;
  
  // Sneaking bounce
  const bounce = isSneaking ? Math.sin(frame * 0.3) * 6 : 0;

  // Looking left and right (Frames 120 - 200)
  const lookDirection = frame > 120 && frame < 200 ? Math.sin((frame - 120) * 0.2) * 15 : 0;

  // Rubbing hands together (Frames 200 - 300)
  const isRubbing = frame >= 200;
  const handOffset = isRubbing ? Math.sin(frame * 0.8) * 4 : 0;

  // Tree swaying animation
  const treeSway1 = Math.sin(frame * 0.05) * 3;
  const treeSway2 = Math.cos(frame * 0.06) * 4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0f19", overflow: "hidden", fontFamily: "sans-serif" }}>
      {/* Main Container framed as 9:16 vertical video in the center */}
      <div
        style={{
          position: "absolute",
          left: "calc(50% - 202.5px)",
          top: 0,
          width: 405,
          height: 720,
          backgroundColor: "#111827",
          overflow: "hidden",
          transform: `scale(${zoom})`,
          transformOrigin: "center center",
          boxShadow: "0 0 50px rgba(0,0,0,0.8)"
        }}
      >
        {/* Night Sky */}
        <AbsoluteFill style={{ height: "60%", background: "linear-gradient(to bottom, #050515, #1e1b4b)" }}>
          {/* Stars */}
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: `${(i * 37) % 50}%`,
                left: `${(i * 53) % 100}%`,
                width: i % 2 === 0 ? 3 : 2,
                height: i % 2 === 0 ? 3 : 2,
                backgroundColor: "#ffffff",
                borderRadius: "50%",
                opacity: (Math.sin(frame * 0.1 + i) + 1) * 0.4 + 0.2,
              }}
            />
          ))}

          {/* Big Glowing Moonlight */}
          <div
            style={{
              position: "absolute",
              top: 50,
              left: moonX,
              width: 70,
              height: 70,
              borderRadius: "50%",
              backgroundColor: "#fef08a",
              boxShadow: "0 0 40px 15px rgba(254, 240, 138, 0.3)",
            }}
          />
        </AbsoluteFill>

        {/* Bangladeshi Village House (Background/Midground) */}
        <div style={{ position: "absolute", bottom: 180, left: 40, width: 325, height: 320 }}>
          {/* Tin Shed Roof (Chala) */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: -20,
              width: 365,
              height: 90,
              backgroundColor: "#b91c1c",
              clipPath: "polygon(50% 0%, 100% 30%, 100% 45%, 0% 45%, 0% 30%)",
              boxShadow: "0 10px 15px -3px rgba(0,0,0,0.5)"
            }}
          />
          {/* Roof Corrugation lines */}
          <div
            style={{
              position: "absolute",
              top: 25,
              left: 20,
              width: 285,
              height: 40,
              background: "repeating-linear-gradient(90deg, #991b1b, #991b1b 10px, #ef4444 10px, #ef4444 12px)",
              clipPath: "polygon(50% 0%, 100% 40%, 0% 40%)",
            }}
          />

          {/* House Body (Mud/Brick wall painted colorful) */}
          <div
            style={{
              position: "absolute",
              top: 75,
              left: 30,
              width: 265,
              height: 225,
              backgroundColor: "#fde047",
              border: "4px solid #ca8a04",
              borderRadius: "4px",
            }}
          >
            {/* Wooden Door */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 100,
                width: 65,
                height: 130,
                backgroundColor: "#78350f",
                borderTopLeftRadius: 30,
                borderTopRightRadius: 30,
                border: "3px solid #451a03",
              }}
            />

            {/* Colorful Window */}
            <div
              style={{
                position: "absolute",
                top: 40,
                left: 30,
                width: 50,
                height: 60,
                backgroundColor: "#0284c7",
                border: "4px solid #0369a1",
                borderRadius: "8px",
              }}
            >
              {/* Window cross */}
              <div style={{ position: "absolute", top: "50%", width: "100%", height: 4, backgroundColor: "#0369a1" }} />
              <div style={{ position: "absolute", left: "50%", height: "100%", width: 4, backgroundColor: "#0369a1" }} />
              {/* Warm light from window */}
              <div style={{ position: "absolute", inset: 4, backgroundColor: "#fef08a", opacity: 0.8, borderRadius: "4px" }} />
            </div>

            <div
              style={{
                position: "absolute",
                top: 40,
                right: 30,
                width: 50,
                height: 60,
                backgroundColor: "#0284c7",
                border: "4px solid #0369a1",
                borderRadius: "8px",
              }}
            >
              <div style={{ position: "absolute", top: "50%", width: "100%", height: 4, backgroundColor: "#0369a1" }} />
              <div style={{ position: "absolute", left: "50%", height: "100%", width: 4, backgroundColor: "#0369a1" }} />
              <div style={{ position: "absolute", inset: 4, backgroundColor: "#fef08a", opacity: 0.8, borderRadius: "4px" }} />
            </div>
          </div>
        </div>

        {/* Ground (Grass and dirt path) */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: 180,
            backgroundColor: "#14532d",
            borderTop: "6px solid #166534",
          }}
        >
          {/* Bush silhouettes */}
          <div style={{ position: "absolute", top: -20, left: -10, width: 120, height: 40, backgroundColor: "#065f46", borderRadius: "50% 50% 0 0" }} />
          <div style={{ position: "absolute", top: -15, right: -20, width: 150, height: 45, backgroundColor: "#065f46", borderRadius: "50% 50% 0 0" }} />
        </div>

        {/* Moving Trees (Foreground elements) */}
        <div
          style={{
            position: "absolute",
            bottom: 120,
            left: -30,
            transform: `rotate(${treeSway1}deg)`,
            transformOrigin: "bottom center",
          }}
        >
          {/* Tree trunk */}
          <div style={{ width: 35, height: 250, backgroundColor: "#451a03", marginLeft: 40 }} />
          {/* Foliage */}
          <div style={{ position: "absolute", top: -40, left: 10, width: 90, height: 120, backgroundColor: "#14532d", borderRadius: "50%" }} />
          <div style={{ position: "absolute", top: 20, left: -10, width: 110, height: 130, backgroundColor: "#166534", borderRadius: "50%" }} />
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 120,
            right: -40,
            transform: `rotate(${treeSway2}deg)`,
            transformOrigin: "bottom center",
          }}
        >
          <div style={{ width: 40, height: 280, backgroundColor: "#451a03", marginRight: 50 }} />
          <div style={{ position: "absolute", top: -50, right: 10, width: 100, height: 140, backgroundColor: "#064e3b", borderRadius: "50%" }} />
        </div>

        {/* CHARACTER: Kalu the Skinny Thief */}
        <div
          style={{
            position: "absolute",
            bottom: 110,
            left: kaluX + 80,
            transform: `translateY(${bounce}px)`,
            width: 100,
            height: 240,
          }}
        >
          {/* Shadow */}
          <div
            style={{
              position: "absolute",
              bottom: -5,
              left: 20,
              width: 60,
              height: 15,
              backgroundColor: "rgba(0,0,0,0.4)",
              borderRadius: "50%",
            }}
          />

          {/* Legs (Trousers) */}
          <div style={{ position: "absolute", bottom: 0, left: 32, width: 14, height: 95, backgroundColor: "#0f172a", borderRadius: 6 }} />
          <div style={{ position: "absolute", bottom: 0, left: 54, width: 14, height: 95, backgroundColor: "#0f172a", borderRadius: 6 }} />
          
          {/* Shoes */}
          <div style={{ position: "absolute", bottom: 0, left: 24, width: 22, height: 10, backgroundColor: "#000", borderRadius: 5 }} />
          <div style={{ position: "absolute", bottom: 0, left: 50, width: 22, height: 10, backgroundColor: "#000", borderRadius: 5 }} />

          {/* Torso (Skinny Blue Shirt) */}
          <div
            style={{
              position: "absolute",
              bottom: 85,
              left: 30,
              width: 40,
              height: 85,
              backgroundColor: "#2563eb",
              borderRadius: "10px",
              boxShadow: "inset 0 0 10px rgba(0,0,0,0.3)"
            }}
          />

          {/* Arms & Hands Rubbing */}
          <div
            style={{
              position: "absolute",
              bottom: 110,
              left: 20,
              width: 60,
              height: 40,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              transform: `translateY(${handOffset}px)`
            }}
          >
            {/* Left Arm */}
            <div style={{ width: 25, height: 12, backgroundColor: "#2563eb", borderRadius: 6, transform: "rotate(25deg)" }} />
            {/* Hands */}
            <div style={{ width: 18, height: 18, backgroundColor: "#fcd34d", borderRadius: "50%", margin: "0 -4px", zIndex: 2, border: "1px solid #b45309" }} />
            {/* Right Arm */}
            <div style={{ width: 25, height: 12, backgroundColor: "#2563eb", borderRadius: 6, transform: "rotate(-25deg)" }} />
          </div>

          {/* Head & Mask */}
          <div
            style={{
              position: "absolute",
              bottom: 160,
              left: 32,
              width: 36,
              height: 44,
              backgroundColor: "#fcd34d", // Skin tone
              borderRadius: "50% 50% 40% 40%",
              transform: `rotate(${lookDirection}deg)`,
              transformOrigin: "bottom center",
              border: "2px solid #b45309"
            }}
          >
            {/* Black Mask */}
            <div
              style={{
                position: "absolute",
                top: 12,
                left: -2,
                width: 40,
                height: 16,
                backgroundColor: "#000",
                borderRadius: "4px",
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center"
              }}
            >
              {/* Eyes glowing mischievously */}
              <div style={{ width: 8, height: 5, backgroundColor: "#fef08a", borderRadius: "50%" }} />
              <div style={{ width: 8, height: 5, backgroundColor: "#fef08a", borderRadius: "50%" }} />
            </div>

            {/* Mischievous Smile */}
            <div
              style={{
                position: "absolute",
                bottom: 6,
                left: 10,
                width: 16,
                height: 8,
                borderBottom: "3px solid #78350f",
                borderRadius: "0 0 10px 10px",
              }}
            />

            {/* Thief Beanie / Cap */}
            <div
              style={{
                position: "absolute",
                top: -6,
                left: -2,
                width: 40,
                height: 18,
                backgroundColor: "#000",
                borderRadius: "50% 50% 0 0",
              }}
            />
          </div>
        </div>

        {/* Cinematic Vignette / Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: "inset 0 0 60px rgba(0,0,0,0.7)",
            pointerEvents: "none",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};