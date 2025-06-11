import React from 'react';
import StatCard from '../common/StatCard';
import TrendRow from './TrendRow';

export default function Analytics() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Analytics & Insights</h1>
          <p className="text-gray-600">Track your donation impact and discover optimization opportunities</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select className="px-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
            <option>Last 30 Days</option>
            <option>Last 3 Months</option>
            <option>Last 6 Months</option>
            <option>Last Year</option>
          </select>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">
            Export
          </button>
        </div>
      </div>
      
      {/* Impact Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Donations" value="156" change="+12% vs. last period" positive={true} />
        <StatCard title="Total Weight" value="423 lbs" change="+8% vs. last period" positive={true} />
        <StatCard title="Carbon Saved" value="185 kg" change="Equivalent to 12 trees" positive={true} />
        <StatCard title="People Fed" value="~320" change="Based on standard portions" positive={true} />
      </div>
      
      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Donation Frequency</h2>
          <div className="h-64 flex items-center justify-center">
            {/* This would be your actual chart component */}
            <img src="/api/placeholder/500/250" alt="Donation frequency chart" className="max-w-full max-h-full" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Food Categories</h2>
          <div className="h-64 flex items-center justify-center">
            {/* This would be your actual chart component */}
            <img src="/api/placeholder/500/250" alt="Food categories pie chart" className="max-w-full max-h-full" />
          </div>
        </div>
      </div>
      
      {/* AI Insights */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">AI-Powered Insights</h2>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
            4 New Insights
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <h3 className="text-sm font-semibold text-blue-800 mb-2">Donation Pattern</h3>
            <p className="text-sm text-blue-700">
              Your bread donations typically expire within 1-2 days. Consider scheduling pickups every Monday and Thursday to maximize freshness.
            </p>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg border border-green-100">
            <h3 className="text-sm font-semibold text-green-800 mb-2">Impact Maximizer</h3>
            <p className="text-sm text-green-700">
              Community Kitchen consistently needs the dairy products you donate. Increasing your dairy donations by 20% could feed an additional 45 people monthly.
            </p>
          </div>
          
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
            <h3 className="text-sm font-semibold text-orange-800 mb-2">Waste Reduction Alert</h3>
            <p className="text-sm text-orange-700">
              April showed 12% more expired items than March. Consider adding a weekly inventory check reminder to reduce waste.
            </p>
          </div>
          
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
            <h3 className="text-sm font-semibold text-purple-800 mb-2">Community Need Forecast</h3>
            <p className="text-sm text-purple-700">
              Local shelters predict higher demand for non-perishables next month due to seasonal changes. Consider increasing these donations by 30%.
            </p>
          </div>
        </div>
      </div>
      
      {/* Donation Trends Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Donation Trends</h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Food Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Donated
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Current Demand
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trend
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Recommendation
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <TrendRow 
                category="Bread & Bakery"
                donated="42 items"
                demand="High"
                trend="Increasing"
                recommendation="Maintain current donation levels"
                positive={true}
              />
              <TrendRow 
                category="Fresh Produce"
                donated="65 lbs"
                demand="Very High"
                trend="Increasing"
                recommendation="Increase donations by 25%"
                positive={true}
              />
              <TrendRow 
                category="Canned Goods"
                donated="87 items"
                demand="Medium"
                trend="Stable" 
                recommendation="Maintain current donation levels"
                positive={null}
              />
              <TrendRow 
                category="Dairy Products"
                donated="32 items"
                demand="High"
                trend="Increasing"
                recommendation="Increase donations by 20%"
                positive={true}
              />
              <TrendRow 
                category="Snacks"
                donated="45 items"
                demand="Low"
                trend="Decreasing"
                recommendation="Reduce donations by 15%"
                positive={false}
              />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 