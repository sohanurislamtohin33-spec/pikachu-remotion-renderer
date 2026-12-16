import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ৫ সেকেন্ড = ১৫০ ফ্রেম (যেহেতু ভিডিও কনফিগারেশন ৩০ fps, তবে প্রম্পটে মোট ৩০-এর জায়গায় ৫ সেকেন্ড বলা হয়েছে, আমরা ১৫০ ফ্রেমে অ্যানিমেশন সীমাবদ্ধ রাখব)
  const duration = 150;

  // ব্যাকগ্রাউন্ড কালার পরিবর্তন (সাজেস্ট করে ফানি মুড)
  const bgHue = interpolate(frame, [0, duration], [190, 310]);

  // মাউসের (চরিত্র ১) অ্যানিমেশন - লাফিয়ে আসা
  const mouseSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 8, stiffness: 100 },
  });
  const mouseX = interpolate(mouseSpring, [0, 1], [-150, 400]);

  // বিড়ালের (চরিত্র ২) চোখ বড় হওয়া এবং কেঁপে ওঠা (ভয়ে)
  const catShake = Math.sin(frame * 1.5) * (frame > 50 ? 5 : 0);
  const catScaleX = interpolate(frame, [45, 55, 60], [1, 1.3, 1.2]);
  const catScaleY = interpolate(frame, [45, 55, 60], [1, 0.7, 1.1]);

  // পপ-আপ টেক্সট অ্যানিমেশন
  const textSpring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 6, stiffness: 200 },
  });

  // জিনিসপত্র উড়ে যাওয়ার অ্যানিমেশন (যেমন: মাছ)
  const fishX = interpolate(frame, [80, 130], [520, 1000], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fishY = interpolate(frame, [80, 105, 130], [350, 100, 350], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fishRotate = interpolate(frame, [80, 130], [0, 720]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `hsl(${bgHue}, 80%, 75%)`,
        fontFamily: 'Arial, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* ফানি সান (সূর্য) */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          right: 60,
          width: 100,
          height: 100,
          borderRadius: '50%',
          backgroundColor: '#FFEE00',
          boxShadow: '0 0 30px #FF9900',
          transform: `scale(${1 + Math.sin(frame / 10) * 0.1})`,
        }}
      >
        {/* সূর্যের চোখ */}
        <div style={{ position: 'absolute', top: 30, left: 25, width: 10, height: 15, backgroundColor: '#000', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', top: 30, left: 65, width: 10, height: 15, backgroundColor: '#000', borderRadius: '50%' }} />
        {/* সূর্যের হাসি */}
        <div style={{ position: 'absolute', top: 55, left: 35, width: 30, height: 15, borderBottom: '4px solid #000', borderRadius: '0 0 20px 20px' }} />
      </div>

      {/* গ্রাউন্ড (মাটি) */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: 200,
          backgroundColor: '#4CAF50',
          borderTop: '8px solid #2E7D32',
        }}
      />

      {/* চরিত্র ১: বিড়াল (ডানপাশে ভীতু হয়ে দাঁড়িয়ে) */}
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 650 + catShake,
          width: 160,
          height: 200,
          transform: `scale(${catScaleX}, ${catScaleY})`,
          transformOrigin: 'bottom center',
        }}
      >
        {/* বিড়ালের বডি */}
        <div style={{ position: 'absolute', bottom: 0, left: 20, width: 120, height: 130, backgroundColor: '#FF9800', borderRadius: '60px 60px 20px 20px' }} />
        {/* বিড়ালের মাথা */}
        <div style={{ position: 'absolute', bottom: 90, left: 10, width: 140, height: 100, backgroundColor: '#FF9800', borderRadius: '50%' }}>
          {/* কান */}
          <div style={{ position: 'absolute', top: -20, left: 15, width: 0, height: 0, borderLeft: '15px solid transparent', borderRight: '15px solid transparent', borderBottom: '30px solid #E65100' }} />
          <div style={{ position: 'absolute', top: -20, right: 15, width: 0, height: 0, borderLeft: '15px solid transparent', borderRight: '15px solid transparent', borderBottom: '30px solid #E65100' }} />
          
          {/* ভীতু চোখ (বড় গোল গোল) */}
          <div style={{ position: 'absolute', top: 35, left: 30, width: 25, height: 35, backgroundColor: '#FFF', borderRadius: '50%', border: '2px solid #000' }}>
            <div style={{ position: 'absolute', top: 10, left: 8, width: 10, height: 10, backgroundColor: '#000', borderRadius: '50%' }} />
          </div>
          <div style={{ position: 'absolute', top: 35, right: 30, width: 25, height: 35, backgroundColor: '#FFF', borderRadius: '50%', border: '2px solid #000' }}>
            <div style={{ position: 'absolute', top: 10, left: 8, width: 10, height: 10, backgroundColor: '#000', borderRadius: '50%' }} />
          </div>
          {/* মুখ (কাঁপছে) */}
          <div style={{ position: 'absolute', top: 70, left: 60, width: 20, height: 10, borderBottom: '3px solid #000', borderRadius: '0 0 10px 10px' }} />
        </div>
      </div>

      {/* চরিত্র ২: ইঁদুর (মাউস - বাম দিক থেকে হুট করে এন্ট্রি নেয়) */}
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: mouseX,
          width: 120,
          height: 120,
        }}
      >
        {/* ইঁদুরের বডি */}
        <div style={{ position: 'absolute', bottom: 0, left: 20, width: 80, height: 80, backgroundColor: '#9E9E9E', borderRadius: '50%' }} />
        {/* ইঁদুরের মাথা ও কান */}
        <div style={{ position: 'absolute', bottom: 40, left: 60, width: 60, height: 60, backgroundColor: '#9E9E9E', borderRadius: '50%' }}>
          {/* বড় কান */}
          <div style={{ position: 'absolute', top: -25, left: -5, width: 35, height: 35, backgroundColor: '#E0E0E0', borderRadius: '50%', border: '2px solid #9E9E9E' }} />
          {/* চোখ */}
          <div style={{ position: 'absolute', top: 15, left: 25, width: 10, height: 10, backgroundColor: '#000', borderRadius: '50%' }} />
          {/* দাঁত ( ফানি লুক) */}
          <div style={{ position: 'absolute', top: 40, left: 30, width: 10, height: 12, backgroundColor: '#FFF', border: '1px solid #000' }} />
        </div>
      </div>

      {/* উড়ে যাওয়া মাছ (অ্যাকশন এলিমেন্ট) */}
      {frame > 80 && (
        <div
          style={{
            position: 'absolute',
            bottom: fishY,
            left: fishX,
            fontSize: 60,
            transform: `rotate(${fishRotate}deg)`,
          }}
        >
          🐟
        </div>
      )}

      {/* ফানি সাউন্ড ইফেক্ট টেক্সট (BOOM / SURPRISE) */}
      {frame > 60 && frame < 120 && (
        <div
          style={{
            position: 'absolute',
            top: 150,
            left: 450,
            transform: `scale(${textSpring})`,
            fontSize: 80,
            fontWeight: '900',
            color: '#FF0055',
            textShadow: '4px 4px 0px #FFF, -4px -4px 0px #FFF, 4px -4px 0px #FFF, -4px 4px 0px #FFF',
            fontStyle: 'italic',
          }}
        >
          {frame % 10 < 5 ? 'ওমাগো!! 🙀' : 'পলাও!! 🏃‍♂️'}
        </div>
      )}
    </AbsoluteFill>
  );
};