import { useState, useEffect } from 'react';
import { 
  Search, 
  Plus, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  RefreshCw,
  MapPin,
  Calendar
} from 'lucide-react';
import donationService from '../services/donationService';

export default function RecipientDashboard() {
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [requestForm, setRequestForm] = useState({
    foodName: '',
    description: '',
    quantity: '',
    preferredPickupDate: ''
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchDonations();
    fetchRequests();
  }, []);

  const fetchDonations = async () => {
    try {
      const data = await donationService.getDonations();
      setDonations(data.filter(d => d.status === 'available'));
    } catch (err) {
      console.log(err);
      setError('Failed to load available donations');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRequests = async () => {
    try {
      const data = await donationService.getDonationRequestsByUserId(
        JSON.parse(localStorage.getItem('user')).id
      );
      console.log(data);
      setRequests(data);
    } catch (err) {
      console.log(err);
      setError('Failed to load donation requests');
    }
  };

  const handleRequestDonation = (donation) => {
    setSelectedDonation(donation);
    setRequestForm({
      foodName: donation.items,
      description: `Request for ${donation.items} from ${donation.category}`,
      quantity: donation.quantity,
      preferredPickupDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0] // Default to tomorrow
    });
    setShowRequestModal(true);
  };

  const handleSubmitRequest = async () => {
    try {
      await donationService.createDonationRequest({
        donationId: selectedDonation._id,
        status: 'pending'
      });
      setShowRequestModal(false);
      fetchRequests();
      fetchDonations();
    } catch (err) {
      setError(err.message || 'Failed to request donation');
    }
  };

  const handleCancelRequest = async (requestId) => {
    try {
      await donationService.cancelDonationRequest(requestId);
      // Refresh both donations and requests after cancellation
      await Promise.all([fetchDonations(), fetchRequests()]);
    } catch (err) {
      setError(err.message || 'Failed to cancel request');
    }
  };

  const filteredDonations = donations.filter(donation => 
    donation.items.toLowerCase().includes(searchQuery.toLowerCase()) ||
    donation.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Recipient Dashboard</h1>
          <p className="text-gray-600">Browse available donations and manage your requests</p>
        </div>
        <div className="flex space-x-3">
          <button 
            className="p-2 text-gray-600 hover:text-green-500 transition-colors"
            onClick={() => {
              fetchDonations();
              fetchRequests();
            }}
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Available Donations" 
          value={donations.length.toString()} 
          change="Ready for pickup" 
          positive={true} 
        />
        <StatCard 
          title="Pending Requests" 
          value={requests.filter(r => r.status === 'pending').length.toString()} 
          change="Awaiting approval" 
          alert={true}
        />
        <StatCard 
          title="Completed Requests" 
          value={requests.filter(r => r.status === 'completed').length.toString()} 
          change="Successfully received" 
          positive={true}
        />
      </div>

      {/* Search and Filter */}
      <div className="mb-6">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search donations by items or category..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <Search size={20} className="absolute left-3 top-3 text-gray-400" />
        </div>
      </div>

      {/* Available Donations */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Available Donations</h2>
        </div>
        
        {isLoading ? (
          <div className="text-center py-4">
            <p className="text-gray-500">Loading donations...</p>
          </div>
        ) : filteredDonations.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-gray-500">No available donations found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDonations.map(donation => (
              <div key={donation._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-medium text-gray-800">{donation.items}</h3>
                    <p className="text-sm text-gray-500 mt-1">Category: {donation.category}</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    Available
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-gray-600 flex items-center">
                    <MapPin size={14} className="mr-2" />
                    {donation.location}
                  </p>
                  <p className="text-sm text-gray-600 flex items-center">
                    <Calendar size={14} className="mr-2" />
                    Expires: {new Date(donation.expiryDate).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600">
                    Quantity: {donation.quantity}
                  </p>
                </div>
                <button
                  onClick={() => handleRequestDonation(donation)}
                  className="w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  Request Donation
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Request Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Request Donation</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Food Name</label>
                <input
                  type="text"
                  value={requestForm.foodName}
                  onChange={(e) => setRequestForm({...requestForm, foodName: e.target.value})}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  value={requestForm.description}
                  onChange={(e) => setRequestForm({...requestForm, description: e.target.value})}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                  rows="3"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Quantity</label>
                <input
                  type="number"
                  value={requestForm.quantity}
                  onChange={(e) => setRequestForm({...requestForm, quantity: parseInt(e.target.value)})}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                  min="1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Preferred Pickup Date</label>
                <input
                  type="date"
                  value={requestForm.preferredPickupDate}
                  onChange={(e) => setRequestForm({...requestForm, preferredPickupDate: e.target.value})}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                  required
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowRequestModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitRequest}
                className="px-4 py-2 text-sm font-medium text-white bg-green-500 hover:bg-green-600 rounded-md"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request History */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Request History</h2>
        </div>
        
        {requests.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-gray-500">No requests yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map(request => (
              <div key={request._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-gray-800">{request.donation.items}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Requested on: {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    request.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    request.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                    request.status === 'completed' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <p className="text-sm text-gray-600">
                      Quantity: {request.donation.quantity}
                    </p>
                    <p className="text-sm text-gray-600">
                      Category: {request.donation.category}
                    </p>
                  </div>
                  {request.status === 'pending' && (
                    <button
                      onClick={() => handleCancelRequest(request._id)}
                      className="text-sm text-red-600 hover:text-red-700"
                    >
                      Cancel Request
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Stats Card Component
function StatCard({ title, value, change, positive, alert }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
      <p className={`text-sm mt-2 flex items-center ${
        positive ? 'text-green-600' : 
        alert ? 'text-orange-500' : 
        'text-gray-500'
      }`}>
        {change}
      </p>
    </div>
  );
} 