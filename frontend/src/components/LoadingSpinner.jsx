import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({
  size = 24,
  className = "text-indigo-500",
  text = null,
  textClassName = "mt-4 text-lg text-gray-700"
}) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <Loader2 className={`animate-spin ${className}`} size={size} />
      {text && <p className={textClassName}>{text}</p>}
    </div>
  );
};

export default LoadingSpinner;