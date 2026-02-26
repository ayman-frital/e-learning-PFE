import React from 'react';

const ProgressBar = ({ percentage, height = 'h-2', color = 'bg-blue-600' }) => {
  // Clamp percentage between 0 and 100
  const safePercentage = Math.min(100, Math.max(0, percentage));

  return (
    <div className="w-full bg-gray-200 rounded-full dark:bg-gray-700 overflow-hidden">
      <div
        className={`${color} ${height} rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${safePercentage}%` }}
        role="progressbar"
        aria-valuenow={safePercentage}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <span className="sr-only">{safePercentage}% Complete</span>
      </div>
    </div>
  );
};

export default ProgressBar;