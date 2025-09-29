import React from "react";

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 mx-auto mb-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-16 h-16 mx-auto border-4 border-blue-200 rounded-full animate-pulse"></div>
        </div>
        <p className="text-slate-600 font-medium">Loading your calendar...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
