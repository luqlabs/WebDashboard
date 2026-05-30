import React from 'react';

const colorMap = {
  blue: '#4361EE',
  green: '#22C55E',
  amber: '#F59E0B',
  red: '#EF4444',
};

const ProgressBar = ({ value = 0, color = 'blue', height = 6, showLabel = false, className = '' }) => {
  const safeValue = Math.min(100, Math.max(0, value));
  const bg = colorMap[color] || colorMap.blue;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="w-full bg-[#E5E7EB] rounded-full overflow-hidden" style={{ height: `${height}px` }}>
        <div 
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${safeValue}%`, backgroundColor: bg }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-gray-500 whitespace-nowrap">{safeValue}%</span>
      )}
    </div>
  );
};

export default ProgressBar;
