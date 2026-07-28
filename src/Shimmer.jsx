import React, { useState } from "react";
import ReactDOM from "react-dom/client";

const Shimmer = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {Array.from({ length: 12 }).map((_, index) => (
        <div
          key={index}
          className="w-64 rounded-lg border border-gray-200 p-4 shadow-sm"
        >
          {/* Image */}
          <div className="h-40 w-full rounded-lg bg-gray-300 animate-pulse"></div>

          {/* Text */}
          <div className="mt-4 h-5 w-3/4 rounded bg-gray-300 animate-pulse"></div>
          <div className="mt-3 h-4 w-full rounded bg-gray-300 animate-pulse"></div>
          <div className="mt-3 h-4 w-1/2 rounded bg-gray-300 animate-pulse"></div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;