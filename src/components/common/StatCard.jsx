import React from 'react';

export default function StatCard({ title, value, change, positive, alert }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
      <p className={`text-sm mt-2 flex items-center ${positive ? 'text-green-600' : alert ? 'text-orange-500' : 'text-gray-500'}`}>
        {change}
      </p>
    </div>
  );
} 