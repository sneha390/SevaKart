import React from 'react';

export default function SentMessage({ message, time }) {
  return (
    <div className="flex items-end justify-end">
      <div className="max-w-3/4">
        <div className="bg-green-500 p-3 rounded-lg rounded-tr-none shadow-sm">
          <p className="text-white text-sm">{message}</p>
        </div>
        <p className="text-xs text-gray-400 mt-1 mr-1 text-right">{time}</p>
      </div>
    </div>
  );
} 