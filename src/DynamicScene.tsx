import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Phase Timings (Total: 150 frames = 5 seconds @ 30fps) ---
  // 0 - 55: Sneaking in
  // 55 - 75: Anticipation squash
  // 75 - 95: High-speed pounce / leap
  // 85 - 110: Donut gets scared and zooms away
  // 95 - 105: Character crash / faceplant
  // 105 - 150: Dizzy stars, twitching, "BONK!" sound effect

  // 1. Character Movement (X & Y)
  const charX = interpolate(
    frame,
    [0, 55, 75, 95, 100, 150],
    [-150, 420, 390, 820, 840, 840],
    { extrapolateRight: 'clamp' }
  );

  const sneakBounce = frame < 55 ? Math.abs(Math.sin(frame * 0.35)) * -22 : 0;

  const jumpY = interpolate(
    frame,
    [75, 87, 98, 103],
    [0, -220, 20, 10],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const charY = 430 + sneakBounce + jumpY;

  // 2. Character Squash & Stretch
  let scaleX = 1;
  let scaleY = 1;
  let rotation = 0;

  if (frame < 55) {
    scaleX = 1 + Math.sin(frame * 0.35) * 0.08;
    scaleY = 1 - Math.sin(frame * 0.35) * 0.08;
    rotation = Math.sin(frame * 0.35) * 6;
  } else if (frame < 75) {
    // Squat anticipation
    const squatP = interpolate(frame, [55, 75], [0, 1]);
    scaleX = 1 + squatP * 0.45;
    scaleY = 1 - squatP * 0.4;
    rotation = -12;
  } else if (frame < 95) {
    // Stretched airborne leap
    scaleX = 1.35;
    scaleY = 0.75;
    rotation = interpolate(frame, [75, 95], [20, 35]);
  } else if (frame < 105) {
    // Impact pancake flat
    const splatP = interpolate(frame, [95, 101], [0, 1], { extrapolateRight: 'clamp' });
    scaleX = 1.35 + splatP * 0.55;
    scaleY = 0.75 - splatP * 0.55;
    rotation = 0;
  } else {
    // Dizzy wobbly recovery
    const dizzyWobble = Math.sin((frame - 105) * 0.5) * 0.05;
    scaleX = 1.4 + dizzyWobble;
    scaleY = 0.35 - dizzyWobble;
    rotation = 0;
  }

  // 3. Donut Animations
  const donutHover = Math.sin(frame * 0.15) * 8;
  const isDonutPanicking = frame >= 75;

  const donutEscapeX = interpolate(
    frame,
    [80, 88, 110],
    [0, -20, 600],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const donutEscapeY = interpolate(
    frame,
    [80, 88, 110],
    [0, -40, -450],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const donutAngle = interpolate(
    frame,
    [80, 86, 92, 110],
    [0, -18, 45, 60],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // 4. "BONK!" Comic Pop-up
  const bonkSpring = spring({
    frame: frame - 98,
    fps,
    config: { damping: 7, stiffness: 220, mass: 0.6 },
  });

  // 5. Dizzy Stars Rotation
  const starRotate = (frame - 102) * 14;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFE169',
        overflow: 'hidden',
        fontFamily: 'Impact, "Bangers", sans-serif',
      }}
    >
      {/* Cartoon Background Elements */}
      <svg
        style={{ position: 'absolute', width: '100%', height: '100%' }}
        viewBox="0 0 1280 720"
      >
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#80D0FF" />
            <stop offset="100%" stopColor="#C2E9FB" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFA07A" />
            <stop offset="100%" stopColor="#E65100" />
          </linearGradient>
          <radialGradient id="shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>

        {/* Room Wall */}
        <rect width="1280" height="490" fill="url(#wallGrad)" />

        {/* Fun Striped Pattern on Wall */}
        {[-200, 50, 300, 550, 800, 1050, 1300].map((x, i) => (
          <polygon
            key={i}
            points={`${x},0 ${x + 140},0 ${x + 70},490 ${x - 70},490`}
            fill="rgba(255, 255, 255, 0.12)"
          />
        ))}

        {/* Baseboard divider */}
        <rect y="480" width="1280" height="18" fill="#FFF275" stroke="#333" strokeWidth="4" />

        {/* Floor */}
        <rect y="498" width="1280" height="222" fill="url(#floorGrad)" />

        {/* Floor Plank Lines */}
        {[550, 610, 670].map((y, i) => (
          <line
            key={i}
            x1="0"
            y1={y}
            x2="1280"
            y2={y}
            stroke="rgba(0,0,0,0.1)"
            strokeWidth="3"
          />
        ))}

        {/* Stool / Table for Donut */}
        <g transform="translate(850, 410)">
          {/* Shadow */}
          <ellipse cx="0" cy="115" rx="55" ry="12" fill="rgba(0,0,0,0.25)" />
          {/* Legs */}
          <path d="M -30 30 L -42 110" stroke="#795548" strokeWidth="9" strokeLinecap="round" />
          <path d="M 30 30 L 42 110" stroke="#795548" strokeWidth="9" strokeLinecap="round" />
          <path d="M 0 30 L 0 110" stroke="#5D4037" strokeWidth="9" strokeLinecap="round" />
          {/* Stool Top */}
          <ellipse cx="0" cy="28" rx="55" ry="14" fill="#8D6E63" stroke="#3E2723" strokeWidth="4" />
          <ellipse cx="0" cy="23" rx="52" ry="11" fill="#A1887F" />
        </g>
      </svg>

      {/* Speed Action Lines during jump */}
      {frame >= 76 && frame < 97 && (
        <svg
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            opacity: 0.65,
          }}
          viewBox="0 0 1280 720"
        >
          {Array.from({ length: 8 }).map((_, idx) => {
            const lineY = 220 + idx * 45 + (frame % 3) * 8;
            return (
              <line
                key={idx}
                x1={100}
                y1={lineY}
                x2={900}
                y2={lineY}
                stroke="#FFFFFF"
                strokeWidth={5 + (idx % 3) * 3}
                strokeDasharray="90 40"
              />
            );
          })}
        </svg>
      )}

      {/* CHARACTER SHADOW */}
      <div
        style={{
          position: 'absolute',
          left: charX - 55,
          top: 535,
          width: 110 * scaleX,
          height: 22,
          borderRadius: '50%',
          backgroundColor: 'rgba(0,0,0,0.28)',
          transform: `scale(${Math.max(0.4, 1 - (jumpY < 0 ? Math.abs(jumpY) / 320 : 0))})`,
        }}
      />

      {/* CHARACTER CONTAINER */}
      <div
        style={{
          position: 'absolute',
          left: charX,
          top: charY,
          transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scaleX}, ${scaleY})`,
          transformOrigin: 'bottom center',
          width: 130,
          height: 140,
        }}
      >
        <svg viewBox="0 0 130 140" style={{ width: '100%', height: '100%' }}>
          {/* Little Feet */}
          {frame < 95 && (
            <>
              <ellipse
                cx={35 + Math.sin(frame * 0.4) * 8}
                cy={132}
                rx="14"
                ry="8"
                fill="#FF6F00"
                stroke="#222"
                strokeWidth="3.5"
              />
              <ellipse
                cx={95 - Math.sin(frame * 0.4) * 8}
                cy={132}
                rx="14"
                ry="8"
                fill="#FF6F00"
                stroke="#222"
                strokeWidth="3.5"
              />
            </>
          )}

          {/* Main Body (Chubby Blue Monster) */}
          <ellipse
            cx="65"
            cy="70"
            rx="56"
            ry="60"
            fill="#29B6F6"
            stroke="#1565C0"
            strokeWidth="5"
          />

          {/* Belly Highlight */}
          <ellipse cx="65" cy="85" rx="36" ry="38" fill="#81D4FA" opacity="0.8" />

          {/* Cheeks */}
          <ellipse cx="28" cy="74" rx="9" ry="6" fill="#FF80AB" />
          <ellipse cx="102" cy="74" rx="9" ry="6" fill="#FF80AB" />

          {/* EYES */}
          {frame < 98 ? (
            <>
              {/* Big Curious/Hungry Eyes */}
              <circle cx="48" cy="46" r="17" fill="#FFFFFF" stroke="#1565C0" strokeWidth="4" />
              <circle cx="82" cy="46" r="17" fill="#FFFFFF" stroke="#1565C0" strokeWidth="4" />

              {/* Pupils aiming towards the Donut */}
              <circle
                cx={48 + (frame > 75 ? 7 : 5)}
                cy={46 + (frame > 75 ? -2 : 1)}
                r="7.5"
                fill="#111"
              />
              <circle
                cx={82 + (frame > 75 ? 7 : 5)}
                cy={46 + (frame > 75 ? -2 : 1)}
                r="7.5"
                fill="#111"
              />

              {/* Eye sparkle */}
              <circle cx={46 + 4} cy={43} r="3" fill="#FFF" />
              <circle cx={80 + 4} cy={43} r="3" fill="#FFF" />
            </>
          ) : (
            <>
              {/* Dizzy Knocked-Out Eyes (X_X) */}
              <g stroke="#1565C0" strokeWidth="5" strokeLinecap="round">
                <line x1="36" y1="36" x2="56" y2="54" />
                <line x1="56" y1="36" x2="36" y2="54" />
                <line x1="74" y1="36" x2="94" y2="54" />
                <line x1="94" y1="36" x2="74" y2="54" />
              </g>
            </>
          )}

          {/* MOUTH */}
          {frame < 75 && (
            // Silly happy tongue out
            <path
              d="M 50 78 Q 65 98 80 78 Z"
              fill="#D81B60"
              stroke="#880E4F"
              strokeWidth="3.5"
            />
          )}

          {frame >= 75 && frame < 98 && (
            // HUGE OPEN HUNGRY MOUTH
            <g>
              <ellipse cx="65" cy="85" rx="26" ry="22" fill="#880E4F" stroke="#222" strokeWidth="4" />
              <path d="M 52 92 Q 65 106 78 92 Z" fill="#FF4081" />
              <rect x="58" y="66" width="14" height="7" rx="3" fill="#FFF" />
            </g>
          )}

          {frame >= 98 && (
            // Squished wavy dizzy mouth
            <path
              d="M 44 88 Q 54 96 64 88 T 86 88"
              fill="none"
              stroke="#1565C0"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}
        </svg>

        {/* Dizzy Animated Stars after crash */}
        {frame >= 102 && (
          <div
            style={{
              position: 'absolute',
              top: -30,
              left: 20,
              width: 90,
              height: 40,
              transform: `rotate(${starRotate}deg)`,
              pointerEvents: 'none',
            }}
          >
            {[0, 120, 240].map((deg, i) => (
              <span
                key={i}
                style={{
                  position: 'absolute',
                  left: 45 + Math.cos((deg * Math.PI) / 180) * 36,
                  top: 20 + Math.sin((deg * Math.PI) / 180) * 16,
                  fontSize: 22,
                  color: '#FFD700',
                  textShadow: '0 0 5px #FF6F00',
                }}
              >
                ★
              </span>
            ))}
          </div>
        )}
      </div>

      {/* FLYING SMART DONUT */}
      <div
        style={{
          position: 'absolute',
          left: 850 + donutEscapeX,
          top: 395 + donutHover + donutEscapeY,
          transform: `translate(-50%, -50%) rotate(${donutAngle}deg)`,
          width: 95,
          height: 95,
        }}
      >
        <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
          {/* Tiny Angel Wings sprouted in panic */}
          {isDonutPanicking && (
            <g fill="#FFFFFF" stroke="#333" strokeWidth="2.5">
              {/* Left Wing */}
              <path
                d="M 18 35 C -15 10, -10 -15, 15 15 Z"
                transform={`rotate(${Math.sin(frame * 0.9) * 20} 18 35)`}
              />
              {/* Right Wing */}
              <path
                d="M 82 35 C 115 10, 110 -15, 85 15 Z"
                transform={`rotate(${-Math.sin(frame * 0.9) * 20} 82 35)`}
              />
            </g>
          )}

          {/* Donut Dough */}
          <circle cx="50" cy="50" r="42" fill="#E0A96D" stroke="#795548" strokeWidth="4.5" />
          {/* Strawberry Frosting */}
          <circle cx="50" cy="50" r="34" fill="#FF4081" />
          {/* Center Hole */}
          <circle cx="50" cy="50" r="14" fill="#FFE169" stroke="#795548" strokeWidth="4" />

          {/* Rainbow Sprinkles */}
          <line x1="32" y1="26" x2="40" y2="24" stroke="#FFEB3B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="62" y1="26" x2="68" y2="33" stroke="#00E676" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="28" y1="52" x2="34" y2="58" stroke="#00E5FF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="68" y1="65" x2="75" y2="58" stroke="#FFEB3B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="48" y1="74" x2="55" y2="72" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />

          {/* Donut Face (appears panicking when character attacks) */}
          {isDonutPanicking ? (
            <g>
              {/* Panicked Eyes */}
              <ellipse cx="40" cy="38" rx="5" ry="7" fill="#FFF" stroke="#222" strokeWidth="2" />
              <ellipse cx="60" cy="38" rx="5" ry="7" fill="#FFF" stroke="#222" strokeWidth="2" />
              <circle cx="41" cy="38" r="2.5" fill="#000" />
              <circle cx="61" cy="38" r="2.5" fill="#000" />
              {/* Screaming tiny mouth */}
              <ellipse cx="50" cy="42" rx="4" ry="5" fill="#000" />
              {/* Sweat drop */}
              <path d="M 72 25 Q 75 18 78 25 Q 75 30 72 25" fill="#00E5FF" />
            </g>
          ) : (
            // Cute asleep eyes
            <g stroke="#6A1B9A" strokeWidth="2.5" strokeLinecap="round" fill="none">
              <path d="M 37 38 Q 42 42 47 38" />
              <path d="M 53 38 Q 58 42 63 38" />
            </g>
          )}
        </svg>

        {/* Rocket Boost Smoke trail behind escaping donut */}
        {frame >= 88 && (
          <div
            style={{
              position: 'absolute',
              left: -35,
              top: 50,
              fontSize: 32,
              opacity: 0.8,
            }}
          >
            💨
          </div>
        )}
      </div>

      {/* COMIC "BONK!" POPPING EFFECT */}
      {frame >= 98 && (
        <div
          style={{
            position: 'absolute',
            left: 810,
            top: 360,
            transform: `translate(-50%, -50%) scale(${bonkSpring}) rotate(-14deg)`,
            pointerEvents: 'none',
          }}
        >
          {/* Comic Splash Star Background */}
          <svg width="240" height="150" viewBox="0 0 240 150">
            <polygon
              points="120,5 145,50 205,25 185,75 235,95 180,120 200,145 140,135 120,148 95,130 45,148 60,115 10,95 60,75 35,30 95,50"
              fill="#FF1744"
              stroke="#FFF"
              strokeWidth="7"
            />
            <polygon
              points="120,12 142,50 195,30 178,75 220,95 174,115 190,138 138,128 120,140 98,124 52,138 66,110 20,95 66,75 44,35 98,52"
              fill="#FFEA00"
            />
          </svg>

          {/* Sound Effect Text */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: 52,
              fontWeight: 900,
              color: '#D50000',
              textShadow: '3px 3px 0 #FFF, -3px -3px 0 #FFF, 3px -3px 0 #FFF, -3px 3px 0 #FFF, 5px 5px 0 #000',
              letterSpacing: 2,
            }}
          >
            BONK!
          </div>
        </div>
      )}

      {/* HUMOROUS SUBTITLE TEXT */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          width: '100%',
          textAlign: 'center',
          color: '#FFFFFF',
          fontSize: 34,
          fontWeight: 800,
          textShadow: '0 3px 8px rgba(0,0,0,0.6)',
          letterSpacing: 1.5,
        }}
      >
        {frame < 80 ? '🤫 মিশন: মিষ্টি শিকার...' : '😱 ভাগো! ডোনাট উড়ে গেছে!!'}
      </div>
    </AbsoluteFill>
  );
};