import React from 'react';
import ProgressBar from './ProgressBar';

const StatCard = ({ 
  label, 
  value, 
  delta, 
  deltaType = null, 
  subtitle, 
  progressValue, 
  progressColor = 'blue', 
  progressOf 
}) => {
  
  let deltaBadge = null;
  if (deltaType === 'up') {
    deltaBadge = <span className="inline-flex items-center bg-[#DCFCE7] text-[#15803D] text-[11px] px-2 py-0.5 rounded-full font-medium ml-2">↑ {delta}</span>;
  } else if (deltaType === 'down') {
    deltaBadge = <span className="inline-flex items-center bg-[#FEE2E2] text-[#DC2626] text-[11px] px-2 py-0.5 rounded-full font-medium ml-2">↓ {delta}</span>;
  } else if (delta) {
    deltaBadge = <span className="inline-flex items-center bg-[#F3F4F6] text-[#6B7280] text-[11px] px-2 py-0.5 rounded-full font-medium ml-2">{delta}</span>;
  }

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 h-full flex flex-col">
      <p className="text-xs text-[#6B7280] mb-1">{label}</p>
      
      <div className="flex items-center mb-1">
        <span className="text-2xl font-semibold text-[#111827]">{value}</span>
        {deltaBadge}
      </div>
      
      {subtitle && <p className="text-xs text-[#9CA3AF] mt-1">{subtitle}</p>}
      
      {progressValue !== undefined && (
        <div className="mt-auto pt-3">
          {progressOf && (
            <div className="text-xs text-[#6B7280] mb-1.5 font-medium text-right">
              {progressValue} out of {progressOf}
            </div>
          )}
          <ProgressBar value={progressOf ? (progressValue/progressOf)*100 : progressValue} color={progressColor} />
        </div>
      )}
    </div>
  );
};

export default StatCard;
