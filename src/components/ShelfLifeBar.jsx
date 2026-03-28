import React from 'react';

export default function ShelfLifeBar({ daysLeft, totalShelfLife, className = 'h-1.5' }) {
  const percentage = Math.max(0, Math.min(100, (daysLeft / totalShelfLife) * 100));
  
  let colorClass = 'bg-green-fresh';
  let pulseClass = '';
  
  if (daysLeft <= 2) {
    colorClass = 'bg-red-critical';
    pulseClass = 'animate-pulse';
  } else if (daysLeft <= 5) {
    colorClass = 'bg-amber-shelf';
  }

  return (
    <div 
      className={`w-full bg-border-light overflow-hidden ${className}`}
      title={`${daysLeft} days remaining`}
    >
      <div 
        className={`h-full transition-all duration-1000 ease-out ${colorClass} ${pulseClass}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
