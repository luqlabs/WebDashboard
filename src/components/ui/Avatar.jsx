import React, { useState } from 'react';

const bgColors = ['#EEF0FD','#DCFCE7','#FEF3C7','#FEE2E2','#CCFBF1','#EDE9FE','#DBEAFE','#FFF7ED'];
const textColors = ['#4361EE','#15803D','#D97706','#DC2626','#0F766E','#7C3AED','#2563EB','#EA580C'];

const getInitials = (name) => {
  if (!name) return '';
  const words = name.trim().split(' ');
  let initials = '';
  for (let i = 0; i < Math.min(words.length, 2); i++) {
    if (words[i].length > 0) {
      initials += words[i][0].toUpperCase();
    }
  }
  return initials;
};

const getHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
};

const Avatar = ({ name = '', src = null, size = 32, className = '' }) => {
  const [imageError, setImageError] = useState(false);
  
  const initials = getInitials(name);
  const colorIndex = getHash(name) % bgColors.length;
  const bgColor = bgColors[colorIndex];
  const textColor = textColors[colorIndex];
  const fontSize = Math.round(size / 2.8);

  const style = {
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: bgColor,
    color: textColor,
    fontSize: `${fontSize}px`
  };

  if (src && !imageError) {
    return (
      <img 
        src={src} 
        alt={name} 
        style={{ width: `${size}px`, height: `${size}px` }} 
        className={`rounded-full object-cover ${className}`}
        onError={() => setImageError(true)}
      />
    );
  }

  return (
    <div 
      className={`rounded-full flex items-center justify-center font-semibold ${className}`} 
      style={style}
      title={name}
    >
      {initials}
    </div>
  );
};

export default Avatar;
