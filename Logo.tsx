import React from 'react';

// Pure geometric shape, no standard "icon" library.
// Represents the "Echo" or reflection/utility.
export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="4" width="20" height="2" fill="#EDEDED" />
        <rect x="2" y="11" width="14" height="2" fill="#EDEDED" />
        <rect x="2" y="18" width="20" height="2" fill="#EDEDED" />
      </svg>
      <span className="font-bold tracking-wider text-text text-lg">ECHONFT</span>
    </div>
  );
};