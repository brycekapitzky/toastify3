import React from 'react';

export default function ProspectAvatar({ initials, name }) {
  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 
    'bg-red-500', 'bg-yellow-500', 'bg-indigo-500'
  ];
  
  const colorIndex = name.length % colors.length;
  const bgColor = colors[colorIndex];

  return (
    <div className={`
      w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold
      ${bgColor}
    `}>
      {initials}
    </div>
  );
}