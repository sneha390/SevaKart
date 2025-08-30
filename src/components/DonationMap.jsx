import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, MapPin } from 'lucide-react';
import donationService from '../services/donationService';

export default function DonationMap() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const data = await donationService.getDonationRequests();
      setRequests(data);
      setIsLoading(false);
    } catch (err) {
      console.error('Error fetching requests:', err);
      setError('Failed to load donation requests');
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      await donationService.updateDonationRequestStatus(requestId, newStatus);
      // Refresh the requests list after update
      fetchRequests();
    } catch (err) {
      console.error('Error updating status:', err);
      setError(err.message || 'Failed to update request status');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Donation Requests Map</h1>
        <p className="text-gray-600">Manage and respond to donation requests</p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Requests</h2>
          
          {requests.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-gray-500">No pending requests</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map(request => (
                <div key={request._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-800">
                        {request.recipient?.name || 'Anonymous'}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Requested: {new Date(request.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      {request.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(request._id, 'rejected')}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                            title="Reject Request"
                          >
                            <XCircle size={20} />
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(request._id, 'approved')}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors"
                            title="Approve Request"
                          >
                            <CheckCircle size={20} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Donation Details</h4>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">
                          Items: {request.donation?.items}
                        </p>
                        <p className="text-sm text-gray-600">
                          Category: {request.donation?.category}
                        </p>
                        <p className="text-sm text-gray-600">
                          Quantity: {request.donation?.quantity}
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Status</h4>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                        request.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        request.status === 'approved' ? 'bg-green-100 text-green-700' :
                        request.status === 'rejected' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 