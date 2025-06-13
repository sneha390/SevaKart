import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Calendar, 
  ChevronRight, 
  Clock, 
  FileBarChart, 
  Image, 
  Info, 
  Map, 
  MapPin, 
  MessageCircle, 
  Plus, 
  RefreshCw, 
  Search, 
  Settings, 
  User,
  Home,
  Camera,
  MessageSquare,
  BarChart2,
  LogOut,
  ShoppingBag,
  XCircle,
  CheckCircle,
  Truck
} from 'lucide-react';
import authService from '../services/authService';
import userService from '../services/userService';
import donationService from '../services/donationService';
import NewDonation from './NewDonation';
import RecipientDashboard from './RecipientDashboard';
import NavItem from './common/NavItem';
import ChatInterface from './chat/ChatInterface';
import Analytics from './analytics/Analytics';
import ProfileSettings from './profile/ProfileSettings';

export default function FoodDonationApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const user = authService.getCurrentUser();
  
  const renderContent = () => {
    // If user is a recipient, show recipient dashboard
    if (user?.userType === 'recipient') {
      switch(activeTab) {
        case 'dashboard':
          return <RecipientDashboard />;
        case 'chat':
          return <ChatInterface />;
        case 'settings':
          return <ProfileSettings />;
        default:
          return <RecipientDashboard />;
      }
    }
    
    // For donors, show the regular dashboard
    switch(activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'donation-map':
        return <RecipientRequests />;
      case 'scanner':
        return <InventoryScanner />;
      case 'chat':
        return <ChatInterface />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <ProfileSettings />;
      case 'deliveries':
        return <PendingDeliveries />;
      default:
        return <Dashboard />;
    }
  };

  const refreshDashboard = () => {
    console.log('Refreshing dashboard...');
  };
  
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-20 md:w-64 bg-white shadow-lg flex flex-col">
        <div className="p-4 border-b border-gray-100 flex items-center justify-center md:justify-start">
          <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-white font-bold">SK</span>
          </div>
          <h1 className="ml-3 text-xl font-bold text-gray-800 hidden md:block">SevaKart</h1>
        </div>
        
        <div className="flex-1 py-6">
          {user?.userType === 'recipient' ? (
            <>
              <NavItem 
                icon={<FileBarChart size={20} />} 
                label="Dashboard" 
                active={activeTab === 'dashboard'} 
                onClick={() => setActiveTab('dashboard')} 
              />
              <NavItem 
                icon={<MessageCircle size={20} />} 
                label="Messages" 
                active={activeTab === 'chat'} 
                onClick={() => setActiveTab('chat')} 
                badge={3}
              />
            </>
          ) : (
            <>
              <NavItem 
                icon={<FileBarChart size={20} />} 
                label="Dashboard" 
                active={activeTab === 'dashboard'} 
                onClick={() => setActiveTab('dashboard')} 
              />
              <NavItem 
                icon={<Map size={20} />} 
                label="Donation Map" 
                active={activeTab === 'donation-map'} 
                onClick={() => setActiveTab('donation-map')} 
              />
              <NavItem 
                icon={<Truck size={20} />} 
                label="Pending Deliveries" 
                active={activeTab === 'deliveries'} 
                onClick={() => setActiveTab('deliveries')} 
              />
              <NavItem 
                icon={<MessageCircle size={20} />} 
                label="Messages" 
                active={activeTab === 'chat'} 
                onClick={() => setActiveTab('chat')} 
                badge={3}
              />
              <NavItem 
                icon={<FileBarChart size={20} />} 
                label="Analytics" 
                active={activeTab === 'analytics'} 
                onClick={() => setActiveTab('analytics')} 
              />
            </>
          )}
        </div>
        
        <div className="p-4 border-t border-gray-100">
          <NavItem 
            icon={<Settings size={20} />} 
            label="Settings" 
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')} 
          />
          <div className="mt-6 flex items-center px-4 md:px-3">
            <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">{user?.name?.charAt(0) || 'U'}</span>
            </div>
            <div className="ml-3 hidden md:block">
              <p className="text-sm font-medium text-gray-700">{user?.name || 'User'}</p>
              <p className="text-xs text-gray-500">{user?.userType === 'recipient' ? 'Recipient' : 'Donor'}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
}

// Dashboard Page
function Dashboard() {
  const [showNewDonationModal, setShowNewDonationModal] = useState(false);
  const [donations, setDonations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const data = await donationService.getDonations();
      setDonations(data);
    } catch (err) {
      setError('Failed to load donations');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome back, {user?.name || 'User'}!</h1>
          <p className="text-gray-600">Here's what's happening with your donations today.</p>
        </div>
        <div className="flex space-x-3">
          <button 
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            onClick={() => setShowNewDonationModal(true)}
          >
            <Plus size={20} className="mr-2" />
            New Donation
          </button>
      
          <button 
            className="p-2 text-gray-600 hover:text-green-500 transition-colors"
            onClick={fetchDonations}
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
          title="Available Items" 
          value={donations.filter(d => d.status === 'available').length.toString()} 
          change="Active donations" 
          positive={true} 
        />
        <StatCard 
          title="Items Expiring Soon" 
          value={donations.filter(d => {
            const expiryDate = new Date(d.expiryDate);
            const today = new Date();
            const diffTime = expiryDate - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return diffDays <= 2 && d.status === 'available';
          }).length.toString()} 
          change="Within 48 hours" 
          alert={true}
        />
        <StatCard 
          title="Total Donated" 
          value={donations.filter(d => d.status === 'completed').length.toString()} 
          change="Completed donations" 
          positive={true}
        />
      </div>

      {/* Recent Donations */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Recent Donations</h2>
          <button className="text-sm text-green-600 hover:text-green-700">View All</button>
        </div>
        
        {isLoading ? (
          <div className="text-center py-4">
            <p className="text-gray-500">Loading donations...</p>
          </div>
        ) : donations.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-gray-500">No donations yet. Create your first donation!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {donations.slice(0, 5).map(donation => (
              <div key={donation._id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-800">{donation.items}</h3>
                  <p className="text-sm text-gray-500 mt-1">Category: {donation.category}</p>
                  <p className="text-xs text-gray-500 mt-1">Quantity: {donation.quantity}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    donation.status === 'available' ? 'bg-green-100 text-green-700' :
                    donation.status === 'reserved' ? 'bg-blue-100 text-blue-700' :
                    donation.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                  </span>
                  <button className="text-gray-400 hover:text-gray-500">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* New Donation Modal */}
      {showNewDonationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <NewDonation onClose={() => setShowNewDonationModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

// Stats Card Component
function StatCard({ title, value, change, positive, alert }) {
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

// Urgent Need Card Component
function UrgentNeedCard({ organization, need, distance, deadline, urgent }) {
  return (
    <div className={`p-4 rounded-lg border ${urgent ? 'border-red-200 bg-red-50' : 'border-gray-200'} flex justify-between items-center`}>
      <div>
        <h3 className="font-medium text-gray-800">{organization}</h3>
        <p className="text-sm text-gray-600 mt-1">{need}</p>
        <div className="flex items-center gap-4 mt-2">
          <p className="text-xs text-gray-500 flex items-center">
            <MapPin size={12} className="mr-1" />
            {distance}
          </p>
          <p className={`text-xs flex items-center ${urgent ? 'text-red-600' : 'text-orange-500'}`}>
            <Clock size={12} className="mr-1" />
            {deadline}
          </p>
        </div>
      </div>
      <button className={`px-4 py-2 rounded-lg text-sm ${urgent ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-green-500 text-white hover:bg-green-600'}`}>
        Donate
      </button>
    </div>
  );
}

// Activity Item Component
function ActivityItem({ title, description, time }) {
  return (
    <div className="flex items-start">
      <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
        <Info size={16} />
      </div>
      <div className="ml-3">
        <p className="text-sm font-medium text-gray-800">{title}</p>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
        <p className="text-xs text-gray-400 mt-1">{time}</p>
      </div>
    </div>
  );
}

// Scheduled Donation Component
function ScheduledDonation({ title, recipient, time, items }) {
  return (
    <div className="flex items-start">
      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
        <Calendar size={16} />
      </div>
      <div className="ml-3 flex-1">
        <div className="flex justify-between">
          <p className="text-sm font-medium text-gray-800">{title}</p>
          <ChevronRight size={16} className="text-gray-400" />
        </div>
        <p className="text-xs text-gray-500 mt-1">To: {recipient}</p>
        <p className="text-xs text-gray-500 mt-1">{time}</p>
        <p className="text-xs text-gray-400 mt-1">Items: {items}</p>
      </div>
    </div>
  );
}

// Donation Map Page
function RecipientRequests() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await donationService.getDonationRequests();
      setRequests(response);
    } catch (err) {
      setError('Failed to load donation requests');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      const response = await donationService.updateDonationRequestStatus(requestId, newStatus);
      
      if(response.status === 'approved'){
        // Refresh Fthe requests list
        fetchRequests();
      }

    } catch (err) {
      setError(err.message);
    }
  };

  const filteredRequests = requests.filter(request => 
    request.recipient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    request.recipient.organization?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Recipient Requests</h1>
          <p className="text-gray-600">Manage donation requests from recipients</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search recipients..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          </div>
          
          <button 
            className="p-2 text-gray-600 hover:text-green-500 transition-colors"
            onClick={fetchRequests}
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
          title="Total Requests" 
          value={requests.length.toString()} 
          change="All time requests" 
          positive={true} 
        />
        <StatCard 
          title="Pending Requests" 
          value={requests.filter(r => r.status === 'pending').length.toString()} 
          change="Awaiting response" 
          alert={true}
        />
        <StatCard 
          title="Completed Requests" 
          value={requests.filter(r => r.status === 'completed').length.toString()} 
          change="Successfully fulfilled" 
          positive={true}
        />
      </div>

      {/* Requests List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Requests</h2>
          
          {isLoading ? (
            <div className="text-center py-4">
              <p className="text-gray-500">Loading requests...</p>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-gray-500">No requests found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRequests.map(request => (
                <div key={request._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-800">{request.recipient.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {request.recipient.organization || 'Individual Recipient'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Requested on: {new Date(request.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      request.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      request.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                      request.status === 'completed' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Donation Details</h4>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">
                          Items: {request.donation.items}
                        </p>
                        <p className="text-sm text-gray-600">
                          Category: {request.donation.category}
                        </p>
                        <p className="text-sm text-gray-600">
                          Quantity: {request.donation.quantity}
                        </p>
                        <p className="text-sm text-gray-600">
                          Expires: {new Date(request.donation.expiryDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {request.status === 'pending' && (
                      <div className="flex items-center justify-end space-x-3">
                        <button
                          onClick={() => handleStatusUpdate(request._id, 'rejected')}
                          className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          <XCircle size={16} className="inline-block mr-1" />
                          Reject
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(request._id, 'approved')}
                          className="px-4 py-2 text-sm font-medium text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                        >
                          <CheckCircle size={16} className="inline-block mr-1" />
                          Approve
                        </button>
                      </div>
                    )}

                    {request.status === 'approved' && (
                      <div className="flex items-center justify-end">
                        <button
                          onClick={() => handleStatusUpdate(request._id, 'completed')}
                          className="px-4 py-2 text-sm font-medium text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                        >
                          <CheckCircle size={16} className="inline-block mr-1" />
                          Mark as Completed
                        </button>
                      </div>
                    )}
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

// Inventory Scanner Page
function InventoryScanner() {
  const [scanState, setScanState] = useState('ready'); // ready, scanning, result
  
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Inventory Scanner</h1>
          <p className="text-gray-600">Scan items to quickly add them to your donation inventory</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Scan Item</h2>
            
            <div className="bg-gray-50 rounded-lg overflow-hidden h-64 mb-4 flex items-center justify-center relative">
              {scanState === 'ready' && (
                <div className="text-center">
                  <Image size={48} className="mx-auto text-gray-400" />
                  <p className="mt-3 text-gray-500">Take a photo or scan barcode</p>
                </div>
              )}
              
              {scanState === 'scanning' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <img src="/api/placeholder/600/400" alt="Camera view" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 border-2 border-green-500 animate-pulse"></div>
                </div>
              )}
              
              {scanState === 'result' && (
                <div className="absolute inset-0">
                  <img src="/api/placeholder/600/400" alt="Scanned item" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 p-3">
                    <p className="text-green-600 font-medium">✓ Item recognized: Canned Beans (2 items)</p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex gap-3">
              <button 
                className="flex-1 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
                onClick={() => setScanState(scanState === 'ready' ? 'scanning' : scanState === 'scanning' ? 'result' : 'ready')}
              >
                {scanState === 'ready' && 'Take Photo'}
                {scanState === 'scanning' && 'Analyzing...'}
                {scanState === 'result' && 'Add to Inventory'}
              </button>
              <button className="py-3 px-4 bg-white border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">
                Enter Manually
              </button>
            </div>
          </div>
          
          {scanState === 'result' && (
            <div className="bg-white p-6 rounded-xl shadow-sm mt-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Item Details</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    defaultValue="Canned Beans"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                  <input 
                    type="number" 
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    defaultValue="2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option>Canned Goods</option>
                    <option>Fresh Produce</option>
                    <option>Dairy</option>
                    <option>Grains</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                  <input 
                    type="date" 
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    defaultValue="2025-06-24"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Recent Scans</h2>
              <button className="text-sm text-green-600 hover:text-green-700">View All</button>
            </div>
            
            <div className="space-y-4">
              <RecentScanItem 
                name="Rice (5kg bag)"
                category="Grains"
                expiry="01/05/2026"
                time="Just now"
              />
              <RecentScanItem 
                name="Bread"
                category="Bakery"
                expiry="04/27/2025"
                time="10 minutes ago"
                expiringAlert={true}
              />
              <RecentScanItem 
                name="Apples (6 count)"
                category="Fresh Produce"
                expiry="05/01/2025"
                time="Yesterday"
              />
              <RecentScanItem 
                name="Milk (1 gallon)"
                category="Dairy"
                expiry="04/30/2025"
                time="Yesterday"
                expiringAlert={true}
              />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm mt-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">AI Insights</h2>
            
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 mb-4">
              <p className="text-sm text-blue-800">
                <strong>Donation Pattern:</strong> You regularly donate bread products that are near expiry. Consider setting up a recurring donation schedule with local bakeries.
              </p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
              <p className="text-sm text-green-800">
                <strong>Efficiency Tip:</strong> Community Kitchen is closest to you and frequently needs the items you donate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Recent Scan Item Component
function RecentScanItem({ name, category, expiry, time, expiringAlert }) {
  return (
    <div className="flex items-start">
      <div className={`h-10 w-10 rounded-lg ${expiringAlert ? 'bg-orange-100 text-orange-500' : 'bg-green-100 text-green-500'} flex items-center justify-center flex-shrink-0`}>
        <Image size={18} />
      </div>
      <div className="ml-3 flex-1">
        <div className="flex justify-between items-start">
          <p className="text-sm font-medium text-gray-800">{name}</p>
          <p className="text-xs text-gray-400">{time}</p>
        </div>
        <p className="text-xs text-gray-500 mt-1">Category: {category}</p>
        <div className="flex items-center mt-1">
          <p className={`text-xs ${expiringAlert ? 'text-orange-500' : 'text-gray-500'}`}>
            Expires: {expiry}
          </p>
          {expiringAlert && (
            <span className="ml-2 px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full">
              Expiring Soon
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// Pending Deliveries Component
function PendingDeliveries() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await donationService.getApprovedDonationRequestsByRecipientId(
        JSON.parse(localStorage.getItem('user')).id
      );
      setRequests(response);
    } catch (err) {
      setError('Failed to load pending deliveries');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      await donationService.updateDonationRequestStatus(requestId, newStatus);
      fetchRequests();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredRequests = requests.filter(request => {
    if (!request?.recipient) return false;
    const nameMatch = request.recipient.name?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    const orgMatch = request.recipient.organization?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    return nameMatch || orgMatch;
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Pending Deliveries</h1>
          <p className="text-gray-600">Manage approved donations that need to be delivered</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search recipients..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          </div>
          
          <button 
            className="p-2 text-gray-600 hover:text-green-500 transition-colors"
            onClick={fetchRequests}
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
          title="Pending Deliveries" 
          value={requests.length.toString()} 
          change="Awaiting delivery" 
          alert={true}
        />
        <StatCard 
          title="Today's Deliveries" 
          value={requests.filter(r => {
            const today = new Date();
            const requestDate = new Date(r.createdAt);
            return requestDate.toDateString() === today.toDateString();
          }).length.toString()} 
          change="Scheduled for today" 
          positive={true}
        />
        <StatCard 
          title="Completed Deliveries" 
          value={requests.filter(r => r.status === 'completed').length.toString()} 
          change="Successfully delivered" 
          positive={true}
        />
      </div>

      {/* Deliveries List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Delivery List</h2>
          
          {isLoading ? (
            <div className="text-center py-4">
              <p className="text-gray-500">Loading deliveries...</p>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-gray-500">No pending deliveries found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRequests.map(request => (
                <div key={request._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-800">{request.recipient.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {request.recipient.organization || 'Individual Recipient'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Approved on: {new Date(request.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleStatusUpdate(request._id, 'completed')}
                        className="px-4 py-2 text-sm font-medium text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                      >
                        <CheckCircle size={16} className="inline-block mr-1" />
                        Mark as Delivered
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Donation Details</h4>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">
                          Items: {request.donation?.items || 'Not specified'}
                        </p>
                        <p className="text-sm text-gray-600">
                          Category: {request.donation?.category || 'Not specified'}
                        </p>
                        <p className="text-sm text-gray-600">
                          Quantity: {request.donation?.quantity || 'Not specified'}
                        </p>
                        <p className="text-sm text-gray-600">
                          Expires: {request.donation?.expiryDate ? new Date(request.donation.expiryDate).toLocaleDateString() : 'Not specified'}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Delivery Information</h4>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600 flex items-center">
                          <MapPin size={14} className="mr-2" />
                          {request.recipient.address || 'Address not provided'}
                        </p>
                        <p className="text-sm text-gray-600 flex items-center">
                          <Clock size={14} className="mr-2" />
                          Preferred pickup time: {request.preferredPickupTime || 'Not specified'}
                        </p>
                      </div>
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
