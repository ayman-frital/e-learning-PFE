import React from 'react';

/**
 * ProgressBar Component
 * Visual bar displaying progress percentage
 */
const ProgressBar = ({ 
  percentage = 0, 
  status = 'not_started',
  size = 'md',
  showLabel = true,
  animated = true 
}) => {
  // Determine colors based on status
  const getColorClass = () => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'in_progress':
        return 'bg-blue-500';
      default:
        return 'bg-gray-300';
    }
  };

  // Determine height based on size
  const getHeightClass = () => {
    switch (size) {
      case 'sm':
        return 'h-2';
      case 'lg':
        return 'h-6';
      default:
        return 'h-4';
    }
  };

  const colorClass = getColorClass();
  const heightClass = getHeightClass();
  const animationClass = animated ? 'transition-all duration-300' : '';

  return (
    <div className="flex items-center gap-2 w-full">
      <div className={`flex-1 bg-gray-200 rounded-full overflow-hidden ${heightClass}`}>
        <div
          className={`${colorClass} ${heightClass} ${animationClass} flex items-center justify-center`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        >
          {showLabel && size !== 'sm' && (
            <span className="text-xs font-semibold text-white px-1">
              {percentage.toFixed(0)}%
            </span>
          )}
        </div>
      </div>
      {showLabel && size === 'sm' && (
        <span className="text-xs font-medium text-gray-700 min-w-fit">
          {percentage.toFixed(0)}%
        </span>
      )}
    </div>
  );
};

export default ProgressBar;
