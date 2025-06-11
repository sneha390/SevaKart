import React from 'react';

export default function TrendRow({ category, donated, demand, trend, positive }) {
  return (
    <tr>
      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
        {category}
      </td>
      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
        {donated}
      </td>
      <td className="px-4 py-4 whitespace-nowrap text-sm">
        <span className={`px-2 py-1 rounded-full text-xs ${
          demand === 'High' ? 'bg-green-100 text-green-700' : 
          demand === 'Medium' ? 'bg-blue-100 text-blue-700' : 
          'bg-gray-100 text-gray-700'
        }`}>
          {demand}
        </span>
      </td>
      <td className="px-4 py-4 whitespace-nowrap text-sm">
        <span className={`flex items-center ${
          positive ? 'text-green-600' : 'text-gray-600'
        }`}>
          {trend}
        </span>
      </td>
    </tr>
  );
} 