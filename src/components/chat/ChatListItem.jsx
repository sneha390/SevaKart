import React from 'react';
import { User } from 'lucide-react';

export default function ChatListItem({ name, message, time, unread, active, onClick }) {
  return (
    <div 
      className={`px-4 py-3 cursor-pointer ${active ? 'bg-green-50' : 'hover:bg-gray-50'}`}
      onClick={onClick}
    >
      <div className="flex items-start">
        <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink0">
          <User size={20} />
        </div>
        <div className="ml-3 flex-1 overflow-hidden">
          <div className="flex justify-between items-baseline">
            <h3 className={`font-medium truncate ${unread ? 'text-gray-800' : 'text-gray-600'}`}>{name}</h3>
            <p className="text-xs text-gray-400 ml-2 whitespace-nowrap">{time}</p>
          </div>
          <p className={`text-sm truncate ${unread ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>
            {message}
          </p>
        </div>
        {unread && (
          <div className="h-2 w-2 bg-green-500 rounded-full ml-1 mt-2"></div>
        )}
      </div>
    </div>
  );
} 