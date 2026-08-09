import React from 'react';

export const MessengerIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.453 5.523 3.734 7.218V22l3.383-1.858c.925.257 1.907.397 2.883.397 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.2 12.058l-2.58-2.756-5.032 2.756 5.536-5.875 2.62 2.756 4.992-2.756-5.536 5.875z" />
  </svg>
);
