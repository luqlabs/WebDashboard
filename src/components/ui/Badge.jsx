import React from 'react';

const colorMap = {
  success: 'bg-[#DCFCE7] text-[#15803D]',
  danger: 'bg-[#FEE2E2] text-[#DC2626]',
  warning: 'bg-[#FEF3C7] text-[#D97706]',
  info: 'bg-[#DBEAFE] text-[#2563EB]',
  gray: 'bg-[#F3F4F6] text-[#6B7280]',
  purple: 'bg-[#EDE9FE] text-[#7C3AED]',
  teal: 'bg-[#CCFBF1] text-[#0F766E]',
};

const sizeMap = {
  sm: 'text-[11px] px-2 py-0.5',
  md: 'text-xs px-2.5 py-1',
};

const Badge = ({ variant = 'gray', size = 'md', children, className = '' }) => {
  const colorClass = colorMap[variant] || colorMap.gray;
  const sizeClass = sizeMap[size] || sizeMap.md;

  return (
    <span className={`inline-flex items-center justify-center rounded-full font-medium ${colorClass} ${sizeClass} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
