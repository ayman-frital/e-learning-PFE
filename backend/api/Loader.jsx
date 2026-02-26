import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ fullScreen = true }) => {
  const containerClass = fullScreen 
    ? "flex items-center justify-center min-h-screen bg-gray-50" 
    : "flex items-center justify-center w-full h-full p-8";

  return (
    <div className={containerClass}>
      <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
    </div>
  );
};

export default Loader;