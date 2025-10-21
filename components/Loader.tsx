
import React from 'react';

interface LoaderProps {
  isReviewing: boolean;
}

export const Loader: React.FC<LoaderProps> = ({ isReviewing }) => {
  const message = isReviewing 
    ? "Gemini is analyzing your code... This may take a moment."
    : "Processing your files...";

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <div className="w-16 h-16 border-4 border-slate-500 border-t-cyan-400 rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-semibold text-gray-200">{message}</p>
    </div>
  );
};
