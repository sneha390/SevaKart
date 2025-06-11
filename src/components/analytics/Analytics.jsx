import React, { useState, useEffect } from 'react';
import StatCard from '../common/StatCard';
import TrendRow from './TrendRow';
import donationService from '../../services/donationService';
import { Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('30');
  const [donations, setDonations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDonations();
  }, [timeRange]);

  const fetchDonations = async () => {
    try {
      setIsLoading(true);
      const data = await donationService.getDonations();
      setDonations(data);
    } catch (err) {
      setError('Failed to load donation data');
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate analytics data
  const calculateStats = () => {
    const totalDonations = donations.length;
    const totalWeight = donations.reduce((sum, d) => sum + (d.quantity || 0), 0);
    const completedDonations = donations.filter(d => d.status === 'completed').length;
    const peopleFed = Math.round(totalWeight * 2); // Rough estimate: 1 unit feeds 2 people

    return {
      totalDonations,
      totalWeight,
      completedDonations,
      peopleFed
    };
  };

  // Prepare chart data
  const prepareChartData = () => {
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    const donationFrequency = last30Days.map(date => 
      donations.filter(d => d.createdAt?.split('T')[0] === date).length
    );

    const categoryData = donations.reduce((acc, d) => {
      acc[d.category] = (acc[d.category] || 0) + 1;
      return acc;
    }, {});

    return {
      frequency: {
        labels: last30Days.map(date => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
        datasets: [{
          label: 'Donations',
          data: donationFrequency,
          borderColor: 'rgb(34, 197, 94)',
          tension: 0.1
        }]
      },
      categories: {
        labels: Object.keys(categoryData),
        datasets: [{
          data: Object.values(categoryData),
          backgroundColor: [
            'rgb(34, 197, 94)',
            'rgb(59, 130, 246)',
            'rgb(234, 179, 8)',
            'rgb(239, 68, 68)',
            'rgb(168, 85, 247)'
          ]
        }]
      }
    };
  };

  const stats = calculateStats();
  const chartData = prepareChartData();

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Analytics & Insights</h1>
          <p className="text-gray-600">Track your donation impact and discover optimization opportunities</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select 
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
          >
            <option value="30">Last 30 Days</option>
            <option value="90">Last 3 Months</option>
            <option value="180">Last 6 Months</option>
            <option value="365">Last Year</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error}
        </div>
      )}
      
      {/* Impact Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Donations" 
          value={stats.totalDonations.toString()} 
          change={`${Math.round((stats.totalDonations / 30) * 100)}% completion rate`} 
          positive={true} 
        />
        <StatCard 
          title="Total Items" 
          value={stats.totalWeight.toString()} 
          change="Total items donated" 
          positive={true} 
        />
        <StatCard 
          title="Completed" 
          value={stats.completedDonations.toString()} 
          change="Successfully delivered" 
          positive={true} 
        />
        <StatCard 
          title="People Fed" 
          value={stats.peopleFed.toString()} 
          change="Estimated impact" 
          positive={true} 
        />
      </div>
      
      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Donation Frequency</h2>
          <div className="h-64">
            <Line 
              data={chartData.frequency}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false
                  }
                }
              }}
            />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Food Categories</h2>
          <div className="h-64">
            <Pie 
              data={chartData.categories}
              options={{
                responsive: true,
                maintainAspectRatio: false
              }}
            />
          </div>
        </div>
      </div>
      
      {/* Key Insights */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Key Insights</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <h3 className="text-sm font-semibold text-blue-800 mb-2">Donation Pattern</h3>
            <p className="text-sm text-blue-700">
              {stats.totalDonations > 0 
                ? `You've made ${stats.totalDonations} donations in the last ${timeRange} days, averaging ${Math.round(stats.totalDonations / parseInt(timeRange))} donations per day.`
                : 'Start making donations to see your patterns.'}
            </p>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg border border-green-100">
            <h3 className="text-sm font-semibold text-green-800 mb-2">Impact Summary</h3>
            <p className="text-sm text-green-700">
              {stats.completedDonations > 0
                ? `You've successfully completed ${stats.completedDonations} donations, helping feed approximately ${stats.peopleFed} people.`
                : 'Complete your first donation to start making an impact.'}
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
                  Completion Rate
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {chartData?.categories?.data ? 
                Object.entries(chartData.categories.data).map(([category, count], index) => (
                  <TrendRow 
                    key={category}
                    category={category}
                    donated={`${count} items`}
                    demand={count > 10 ? 'High' : count > 5 ? 'Medium' : 'Low'}
                    trend={count > 10 ? 'Increasing' : count > 5 ? 'Stable' : 'Decreasing'}
                    recommendation={count > 10 ? 'Maintain current levels' : count > 5 ? 'Consider increasing' : 'Increase donations'}
                    positive={count > 5}
                  />
                ))
                : (
                  <tr>
                    <td colSpan="4" className="px-4 py-4 text-center text-sm text-gray-500">
                      {isLoading ? 'Loading data...' : 'No donation data available'}
                    </td>
                  </tr>
                )
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 