import React, { useEffect, useState } from 'react';

interface VoiceVisualizerProps {
  isActive: boolean;
  color?: string;
}

const VoiceVisualizer: React.FC<VoiceVisualizerProps> = ({ isActive, color = 'var(--primary)' }) => {
  const [bars, setBars] = useState<number[]>(new Array(15).fill(10));

  useEffect(() => {
    let interval: any;
    if (isActive) {
      interval = setInterval(() => {
        setBars(new Array(15).fill(0).map(() => Math.random() * 50 + 10));
      }, 100);
    } else {
      setBars(new Array(15).fill(10));
    }
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="visualizer-container">
      {bars.map((height, i) => (
        <div
          key={i}
          className="visualizer-bar"
          style={{ 
            height: `${height}px`,
            background: isActive ? color : '#334155'
           }}
        />
      ))}
    </div>
  );
};

export default VoiceVisualizer;
