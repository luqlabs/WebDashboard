import React from 'react';

const ProgressCircle = ({ value = 0, size = 32, strokeWidth = 3, className = '' }) => {
  const safeValue = Math.min(100, Math.max(0, value));
  
  let color = '#EF4444'; // red
  if (safeValue >= 70) color = '#22C55E'; // green
  else if (safeValue >= 40) color = '#F59E0B'; // amber

  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference - (safeValue / 100) * circumference;
  const fontSize = Math.round(size / 3.5);

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div 
        className="absolute flex items-center justify-center font-semibold text-[#111827]" 
        style={{ fontSize: `${fontSize}px` }}
      >
        {safeValue}%
      </div>
    </div>
  );
};

export default ProgressCircle;
