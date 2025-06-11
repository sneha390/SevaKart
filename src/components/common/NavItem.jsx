import React from 'react';

export default function NavItem({ icon, label, active = false, onClick, badge }) {
  return (
    <div 
      className={`flex items-center px-4 py-3 cursor-pointer transition-colors ${active ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-50'}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-center">
        {icon}
      </div>
      <span className="ml-3 text-sm font-medium hidden md:block">{label}</span>
      {badge && (
        <div className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center hidden md:flex">
          {badge}
        </div>
      )}
    </div>
  );
} 