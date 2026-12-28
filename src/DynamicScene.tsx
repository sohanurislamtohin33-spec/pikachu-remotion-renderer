export const DURATION_IN_FRAMES = 300;

export const DynamicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const scale = interpolate(frame, [0, 30, 60], [0.5, 1.2, 1], {
   ExtrapolateLeft: 'clamp',     ExtrapolateRight: 'clamp',
  });
  
  const rotation = interpolate(frame, [90, 120], [0, 360], {
    ExtrapolateLeft: 'clamp',     ExtrapolateRight: 'clamp',
  });
  
  const yPosition = interpolate(frame, [30, 90], [800, 200], {
    ExtrapolateLeft: 'clamp',     ExtrapolateRight: 'clamp',
  });
  
  const borderRadius = interpolate(frame, [150, 180], [0, 50], {
    ExtrapolateLeft: 'clamp',     ExtrapolateRight: 'clamp',
  });
  
  const colorShift = interpolate(frame, [0, 100, 200], 
    ['#ff6b6b', '#4ecdc4', '#ffe66d'], 
    {
      ExtrapolateLeft: 'clamp',       ExtrapolateRight: 'clamp',
    }
  );
  
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a2e' }}>
      <Sequence from={0} duration={300}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',             alignItems: 'center',
          }}
        >
          <AbsoluteFill
            style={{
              width: 300 * scale,
              height: 300 * scale,
              backgroundColor: colorShift,
              borderRadius: borderRadius,
              transform: [{ rotate: `${rotation}deg` }],
              y: yPosition,
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            }}
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};