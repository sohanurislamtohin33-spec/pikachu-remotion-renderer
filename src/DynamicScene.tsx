import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import React from "react";

// --- Background Components ---
const NightVillageHouse: React.FC = () => {
  const frame = useCurrentFrame();
  const float = Math.sin(frame * 0.1) * 3;

  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(to bottom, #0B1026, #1F2847)", position: "relative", overflow: "hidden" }}>
      {/* Stars & Moon */}
      <div style={{ position: "absolute", top: 80, right: 100, width: 120, height: 120, borderRadius: "50%", background: "#F6F1D5", boxShadow: "0 0 30px rgba(246, 241, 213, 0.6)" }} />
      <div style={{ position: "absolute", top: 150, left: 100, color: "#fff", fontSize: 24 }}>✦</div>
      <div style={{ position: "absolute", top: 300, left: 300, color: "#fff", fontSize: 20 }}>✦</div>
      <div style={{ position: "absolute", top: 100, left: 500, color: "#fff", fontSize: 28 }}>✦</div>

      {/* House Body */}
      <div style={{ position: "absolute", bottom: 0, left: 140, width: 800, height: 1100, background: "#C2593F", borderTopLeftRadius: 40, borderTopRightRadius: 40 }}>
        {/* Tin Roof */}
        <div style={{ position: "absolute", top: -120, left: -50, width: 900, height: 140, background: "#334155", clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }} />
        
        {/* Open Window */}
        <div style={{ position: "absolute", top: 300, left: 250, width: 300, height: 400, background: "#0B1026", border: "16px solid #8B4513", borderRadius: "150px 150px 0 0" }}>
          {/* Warm indoor light */}
          <div style={{ width: "100%", height: "100%", background: "rgba(255, 204, 0, 0.2)", borderRadius: "134px 134px 0 0" }} />
        </div>

        {/* Door */}
        <div style={{ position: "absolute", bottom: 0, left: 350, width: 150, height: 350, background: "#5C3A21", borderTopLeftRadius: 75, borderTopRightRadius: 75 }} />
      </div>

      {/* Ground */}
      <div style={{ position: "absolute", bottom: 0, width: "100%", height: 150, background: "#1E3F20" }} />
    </div>
  );
};

const IndoorRoom: React.FC = () => {
  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(to bottom, #FCE4EC, #F8BBD0)", position: "relative", overflow: "hidden" }}>
      {/* Wallpaper pattern / Wall */}
      <div style={{ position: "absolute", top: 0, width: "100%", height: 1400, background: "#FFF9C4" }} />
      {/* Flooring */}
      <div style={{ position: "absolute", bottom: 0, width: "100%", height: 520, background: "#8D6E63", borderTop: "10px solid #5D4037" }} />
      {/* Curtain */}
      <div style={{ position: "absolute", top: 0, left: 100, width: 350, height: 1400, background: "repeating-linear-gradient(90deg, #E91E63, #E91E63 40px, #C2185B 40px, #C2185B 80px)", boxShadow: "10px 0 20px rgba(0,0,0,0.3)" }} />
    </div>
  );
};

// --- Character Components ---
const Thief: React.FC<{ expression?: "normal" | "shocked" | "awkward"; pose?: "walking" | "hiding" | "frozen" }> = ({ expression = "normal", pose = "walking" }) => {
  const frame = useCurrentFrame();
  const walkOffset = pose === "walking" ? Math.sin(frame * 0.5) * 15 : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `translateY(${walkOffset}px)` }}>
      {/* Mask & Head */}
      <div style={{ width: 140, height: 140, background: "#FFD1B3", borderRadius: "50%", position: "relative", border: "4px solid #333" }}>
        {/* Black Mask */}
        <div style={{ position: "absolute", top: 40, left: 0, width: "100%", height: 50, background: "#111", display: "flex", justifyContent: "space-around", alignItems: "center" }}>
          <div style={{ width: 35, height: 25, background: "#FFD1B3", borderRadius: "50%" }} />
          <div style={{ width: 35, height: 25, background: "#FFD1B3", borderRadius: "50%" }} />
        </div>
        {/* Expression Mouth */}
        {expression === "shocked" ? (
          <div style={{ position: "absolute", bottom: 20, left: 50, width: 40, height: 40, background: "#111", borderRadius: "50%" }} />
        ) : (
          <div style={{ position: "absolute", bottom: 25, left: 55, width: 30, height: 10, background: "#111", borderRadius: "10px" }} />
        )}
      </div>
      {/* Skinny Body (Dark Blue Shirt) */}
      <div style={{ width: 90, height: 180, background: "#1A237E", borderRadius: 20, border: "4px solid #333", position: "relative" }}>
        {/* Arms */}
        <div style={{ position: "absolute", top: 10, left: -25, width: 25, height: 120, background: "#FFD1B3", borderRadius: 15, border: "3px solid #333", transform: expression === "shocked" ? "rotate(-45deg)" : "none" }} />
        <div style={{ position: "absolute", top: 10, right: -25, width: 25, height: 120, background: "#FFD1B3", borderRadius: 15, border: "3px solid #333", transform: expression === "shocked" ? "rotate(45deg)" : "none" }} />
      </div>
      {/* Trousers */}
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ width: 35, height: 150, background: "#212121", borderRadius: 10, border: "4px solid #333" }} />
        <div style={{ width: 35, height: 150, background: "#212121", borderRadius: 10, border: "4px solid #333" }} />
      </div>
    </div>
  );
};

const Homeowner: React.FC<{ sleeping?: boolean; laughing?: boolean }> = ({ sleeping = false, laughing = false }) => {
  const frame = useCurrentFrame();
  const laughBounce = laughing ? Math.sin(frame * 0.8) * 15 : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `translateY(${laughBounce}px)` }}>
      {/* Head */}
      <div style={{ width: 180, height: 180, background: "#FFCCBC", borderRadius: "50%", position: "relative", border: "4px solid #333" }}>
        {/* Hair */}
        <div style={{ position: "absolute", top: -10, left: 40, width: 100, height: 40, background: "#212121", borderRadius: "50% 50% 0 0" }} />
        {/* Eyes */}
        {sleeping ? (
          <div style={{ position: "absolute", top: 80, width: "100%", display: "flex", justifyContent: "space-around" }}>
            <span style={{ fontSize: 32, fontWeight: "bold" }}>— —</span>
          </div>
        ) : (
          <div style={{ position: "absolute", top: 70, width: "100%", display: "flex", justifyContent: "space-around" }}>
            <div style={{ width: 25, height: 25, background: "#333", borderRadius: "50%" }} />
            <div style={{ width: 25, height: 25, background: "#333", borderRadius: "50%" }} />
          </div>
        )}
        {/* Mouth */}
        {laughing ? (
          <div style={{ position: "absolute", bottom: 25, left: 45, width: 90, height: 45, background: "#B71C1C", borderRadius: "0 0 50px 50px" }} />
        ) : (
          <div style={{ position: "absolute", bottom: 35, left: 75, width: 30, height: 10, background: "#333", borderRadius: 5 }} />
        )}
      </div>
      {/* Overweight Body (Green Shirt) */}
      <div style={{ width: 240, height: 220, background: "#2E7D32", borderRadius: "50px 50px 20px 20px", border: "4px solid #333", position: "relative" }}>
        {/* Arms */}
        <div style={{ position: "absolute", top: 20, left: -35, width: 35, height: 140, background: "#FFCCBC", borderRadius: 20, border: "4px solid #333" }} />
        <div style={{ position: "absolute", top: 20, right: -35, width: 35, height: 140, background: "#FFCCBC", borderRadius: 20, border: "4px solid #333" }} />
      </div>
      {/* Trousers */}
      <div style={{ display: "flex", gap: 20 }}>
        <div style={{ width: 50, height: 150, background: "#1565C0", borderRadius: 15, border: "4px solid #333" }} />
        <div style={{ width: 50, height: 150, background: "#1565C0", borderRadius: 15, border: "4px solid #333" }} />
      </div>
    </div>
  );
};

const SqueakyToy: React.FC = () => (
  <div style={{ width: 60, height: 60, background: "#FFEB3B", borderRadius: "50%", border: "4px solid #F57F17", display: "flex", justifyContent: "center", alignItems: "center", boxShadow: "0 10px 0 #F57F17" }}>
    <div style={{ width: 20, height: 20, background: "#F44336", borderRadius: "50%" }} />
  </div>
);

// --- Main Dynamic Scene Component ---
export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", fontFamily: "sans-serif" }}>
      
      {/* SCENE 1: 0–120 frames (0–4s) */}
      <Sequence from={0} durationInFrames={120}>
        <NightVillageHouse />
        {/* Thief Walking towards window */}
        <div style={{ position: "absolute", bottom: 100, left: interpolate(frame, [0, 120], [100, 420]) }}>
          <Thief pose="walking" />
        </div>
        {/* Subtitle / Voiceover visual cue */}
        <div style={{ position: "absolute", bottom: 50, width: "100%", textAlign: "center", color: "#FFF", fontSize: 48, fontWeight: "bold", textShadow: "2px 2px 4px #000" }}>
          "এক রাতে এক চোর চুরি করতে গেল!"
        </div>
      </Sequence>

      {/* SCENE 2: 120–240 frames (4–8s) */}
      <Sequence from={120} durationInFrames={120}>
        <IndoorRoom />
        {/* Squeaky Toy on floor */}
        <div style={{ position: "absolute", bottom: 200, left: 500 }}>
          <SqueakyToy />
        </div>
        {/* Surprised Thief */}
        <div style={{ position: "absolute", bottom: 120, left: 450, transform: `translateY(${Math.sin((frame - 120) * 0.5) * -100}px)` }}>
          <Thief expression="shocked" pose="frozen" />
        </div>
        <div style={{ position: "absolute", bottom: 50, width: "100%", textAlign: "center", color: "#FFF", fontSize: 48, fontWeight: "bold", textShadow: "2px 2px 4px #000" }}>
          "কিন্তু পা পড়ল খেলনার ওপর!"
        </div>
      </Sequence>

      {/* SCENE 3: 240–360 frames (8–12s) */}
      <Sequence from={240} durationInFrames={120}>
        <IndoorRoom />
        {/* Sleeping Homeowner in bed */}
        <div style={{ position: "absolute", bottom: 250, left: 650 }}>
          <Homeowner sleeping={frame > 280 ? false : true} />
        </div>
        {/* Curtain & Hiding Thief with legs out */}
        <div style={{ position: "absolute", top: 0, left: 100, width: 350, height: 1400, background: "#C2185B", zIndex: 10, boxShadow: "10px 0 20px rgba(0,0,0,0.5)" }} />
        <div style={{ position: "absolute", bottom: 150, left: 150, zIndex: 5 }}>
          {/* Only legs visible sticking out from behind curtain */}
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ width: 35, height: 150, background: "#212121", borderRadius: 10, border: "4px solid #333" }} />
            <div style={{ width: 35, height: 150, background: "#212121", borderRadius: 10, border: "4px solid #333" }} />
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 50, width: "100%", textAlign: "center", color: "#FFF", fontSize: 48, fontWeight: "bold", textShadow: "2px 2px 4px #000", zIndex: 20 }}>
          "বাড়ির মালিক জেগে উঠতেই চোর লুকাল!" (বুদ্ধু চোরের পা দুটো বাইরে ছিল!)
        </div>
      </Sequence>

      {/* SCENE 4: 360–480 frames (12–16s) */}
      <Sequence from={360} durationInFrames={120}>
        <IndoorRoom />
        {/* Homeowner pointing */}
        <div style={{ position: "absolute", bottom: 250, left: 550 }}>
          <Homeowner laughing={false} />
        </div>
        {/* Revealed Shocked Thief */}
        <div style={{ position: "absolute", bottom: 150, left: 200 }}>
          <Thief expression="shocked" pose="frozen" />
        </div>
        <div style={{ position: "absolute", bottom: 50, width: "100%", textAlign: "center", color: "#FFF", fontSize: 48, fontWeight: "bold", textShadow: "2px 2px 4px #000", zIndex: 20 }}>
          Homeowner: "চুরি করতে এসেছ, নাকি খেলতে?"
        </div>
      </Sequence>

      {/* SCENE 5: 480–600 frames (16–20s) */}
      <Sequence from={480} durationInFrames={120}>
        <IndoorRoom />
        {/* Laughing Homeowner */}
        <div style={{ position: "absolute", bottom: 250, left: 600 }}>
          <Homeowner laughing={true} />
        </div>
        {/* Embarrassed Thief holding toy */}
        <div style={{ position: "absolute", bottom: 150, left: 250 }}>
          <Thief expression="normal" pose="frozen" />
        </div>
        <div style={{ position: "absolute", bottom: 220, left: 320, zIndex: 15 }}>
          <SqueakyToy />
        </div>
        <div style={{ position: "absolute", bottom: 50, width: "100%", textAlign: "center", color: "#FFF", fontSize: 48, fontWeight: "bold", textShadow: "2px 2px 4px #000", zIndex: 20 }}>
          Thief: "ভাই, খেলনাটাই আমাকে ধরিয়ে দিল!"
        </div>
      </Sequence>

    </AbsoluteFill>
  );
};