import React from 'react';
import { User } from 'lucide-react';

export default function ReceivedMessage({ message, time }) {
  return (
    <div className="flex items-end">
      <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink0">
        <User size={16} />
      </div>
      <div className="ml-2 max-w-3/4">
        <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm">
          <p className="text-gray-800 text-sm">{message}</p>
        </div>
        <p className="text-xs text-gray-400 mt-1 ml-1">{time}</p>
      </div>
    </div>
  );
} 