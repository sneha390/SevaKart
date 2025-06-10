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
  ShoppingBag
} from 'lucide-react';
import authService from '../services/authService';
import userService from '../services/userService';

export default function FoodDonationApp() {
  const [activeTab, setActiveTab] = useState('dashboard');

  
  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'donation-map':
        return <DonationMap />;
      case 'scanner':
        return <InventoryScanner />;
      case 'chat':
        return <ChatInterface />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <ProfileSettings />;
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
            icon={<Image size={20} />} 
            label="Scanner" 
            active={activeTab === 'scanner'} 
            onClick={() => setActiveTab('scanner')} 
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
              <span className="text-white text-xs font-bold">SY</span>
            </div>
            <div className="ml-3 hidden md:block">
              <p className="text-sm font-medium text-gray-700">Sneha Yadav</p>
              <p className="text-xs text-gray-500">Donor</p>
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

// Navigation Item Component
function NavItem({ icon, label, active = false, onClick, badge }) {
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

// Dashboard Page
function Dashboard() {
  const [showNewDonationModal, setShowNewDonationModal] = useState(false);
  const user = { name: 'Sneha Yadav' };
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
            className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            onClick={() => navigate('/order')}
          >
            <ShoppingBag size={20} className="mr-2" />
            Order Food
          </button>
          <button 
            className="p-2 text-gray-600 hover:text-green-500 transition-colors"
            // onClick={refreshDashboard}
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Available Items" 
          value="24" 
          change="+2 from yesterday" 
          positive={true} 
        />
        <StatCard 
          title="Items Expiring Soon" 
          value="7" 
          change="Within 48 hours" 
          alert={true}
        />
        <StatCard 
          title="Total Donated" 
          value="156" 
          change="+31% this month" 
          positive={true}
        />
      </div>
      
      {/* Urgent Donation Needs */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Urgent Donation Needs</h2>
          <button className="text-sm text-green-600 hover:text-green-700">View All</button>
        </div>
        
        <div className="space-y-4">
          <UrgentNeedCard 
            organization="Local Food Bank" 
            need="Canned goods & non-perishables" 
            distance="1.4 miles away"
            deadline="Needed by tomorrow"
          />
          <UrgentNeedCard 
            organization="Community Kitchen" 
            need="Fresh vegetables & bread" 
            distance="0.8 miles away"
            deadline="Needed by today"
            urgent={true}
          />
          <UrgentNeedCard 
            organization="Homeless Shelter" 
            need="Ready-to-eat meals & bottled water" 
            distance="2.1 miles away"
            deadline="Needed within 3 days"
          />
        </div>
      </div>
      
      {/* Recent Activities & Scheduled Donations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activities</h2>
          <div className="space-y-4">
            <ActivityItem 
              title="Donation Picked Up" 
              description="Bread and pastries picked up by Community Kitchen" 
              time="2 hours ago"
            />
            <ActivityItem 
              title="New Message" 
              description="Food Bank coordinator sent you a message" 
              time="Yesterday"
            />
            <ActivityItem 
              title="Donation Scheduled" 
              description="Weekly fruits donation scheduled for Friday" 
              time="2 days ago"
            />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Scheduled Donations</h2>
          <div className="space-y-4">
            <ScheduledDonation 
              title="Weekly Bakery Surplus" 
              recipient="Community Kitchen"
              time="Every Tuesday, 5:00 PM"
              items="Bread, Pastries"
            />
            <ScheduledDonation 
              title="Monthly Canned Goods" 
              recipient="Local Food Bank"
              time="1st Sunday of every month"
              items="Canned vegetables, soups"
            />
            <ScheduledDonation 
              title="Grocery Donation" 
              recipient="Homeless Shelter"
              time="This Friday, 4:30 PM"
              items="Fresh produce, dairy products"
            />
          </div>
        </div>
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
function DonationMap() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Donation Map</h1>
          <p className="text-gray-600">Find and connect with donors and recipients near you</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search locations..." 
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          </div>
          
          <button className="px-4 py-2 bg-red-500 text-white rounded-lg flex items-center gap-2 hover:bg-red-600">
            <Bell size={16} />
            <span>Crisis Mode</span>
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm overflow-hidden h-96 relative">
        {/* This would be your actual map component */}
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
          <img src="/api/placeholder/1200/600" alt="Map placeholder" className="w-full h-full object-cover" />
          
          {/* Map pins */}
          <div className="absolute top-1/4 left-1/4">
            <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg cursor-pointer">
              <MapPin size={14} />
            </div>
          </div>
          
          <div className="absolute top-1/2 left-1/2">
            <div className="h-6 w-6 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-lg cursor-pointer">
              <MapPin size={14} />
            </div>
          </div>
          
          <div className="absolute bottom-1/3 right-1/4">
            <div className="h-6 w-6 rounded-full bg-red-500 flex items-center justify-center text-white shadow-lg cursor-pointer">
              <MapPin size={14} />
            </div>
          </div>
        </div>
        
        {/* Map filters */}
        <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Filter By</h3>
          <div className="space-y-2">
            <label className="flex items-center text-sm text-gray-600">
              <input type="checkbox" className="mr-2" defaultChecked />
              Donors
            </label>
            <label className="flex items-center text-sm text-gray-600">
              <input type="checkbox" className="mr-2" defaultChecked />
              Recipients
            </label>
            <label className="flex items-center text-sm text-gray-600">
              <input type="checkbox" className="mr-2" defaultChecked />
              Urgent Needs
            </label>
          </div>
        </div>
        
        {/* Detail card */}
        <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-md w-72">
          <h3 className="font-medium text-gray-800">Community Kitchen</h3>
          <p className="text-sm text-gray-600 mt-1">Non-profit organization</p>
          <p className="text-xs text-gray-500 mt-2">0.8 miles away · Open for donations</p>
          <div className="mt-3 p-2 rounded bg-orange-50 border border-orange-100">
            <p className="text-xs font-medium text-orange-700">Urgent need: Fresh vegetables & bread</p>
          </div>
          <div className="mt-3 flex space-x-2">
            <button className="flex-1 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600">
              Donate
            </button>
            <button className="px-3 py-2 bg-white border border-gray-200 text-gray-600 text-sm rounded hover:bg-gray-50">
              <MessageCircle size={16} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Nearby Donation Opportunities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DonationOpportunityCard
            name="Local Food Bank"
            distance="1.4 miles"
            needs={["Canned goods", "Non-perishables"]}
            type="Organization"
          />
          <DonationOpportunityCard
            name="Community Kitchen"
            distance="0.8 miles"
            needs={["Fresh vegetables", "Bread"]}
            type="Non-profit"
            urgent={true}
          />
          <DonationOpportunityCard
            name="Homeless Shelter"
            distance="2.1 miles"
            needs={["Ready-to-eat meals", "Bottled water"]}
            type="Shelter"
          />
        </div>
      </div>
    </div>
  );
}

// Donation Opportunity Card Component
function DonationOpportunityCard({ name, distance, needs, type, urgent }) {
  return (
    <div className={`bg-white p-6 rounded-xl shadow-sm border-l-4 ${urgent ? 'border-l-red-500' : 'border-l-green-500'}`}>
      <div className="flex justify-between">
        <h3 className="font-medium text-gray-800">{name}</h3>
        {urgent && (
          <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">Urgent</span>
        )}
      </div>
      <p className="text-sm text-gray-500 mt-1">{type}</p>
      <p className="text-xs text-gray-500 mt-2 flex items-center">
        <MapPin size={12} className="mr-1" />
        {distance}
      </p>
      <div className="mt-3">
        <p className="text-xs font-medium text-gray-600">Needs:</p>
        <div className="flex flex-wrap gap-2 mt-1">
          {needs.map((need, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
              {need}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4 flex space-x-2">
        <button className="flex-1 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600">
          Donate
        </button>
        <button className="px-3 py-2 bg-white border border-gray-200 text-gray-600 text-sm rounded hover:bg-gray-50">
          <MessageCircle size={16} />
        </button>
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

// Chat Interface Page (continued)
function ChatInterface() {
  const [activeChat, setActiveChat] = useState('Community Kitchen');
  
  return (
    <div className="flex h-full">
      {/* Chat List */}
      <div className="w-64 bg-white border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Messages</h2>
          <div className="relative mt-3">
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full pl-8 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <Search size={14} className="absolute left-3 top-3 text-gray-400" />
          </div>
        </div>
        
        <div className="overflow-y-auto">
          <ChatListItem 
            name="Community Kitchen"
            message="Thanks for the bread donation!"
            time="12:32 PM"
            unread={true}
            active={activeChat === 'Community Kitchen'}
            onClick={() => setActiveChat('Community Kitchen')}
          />
          <ChatListItem 
            name="Local Food Bank"
            message="Do you have any canned goods?"
            time="Yesterday"
            unread={false}
            active={activeChat === 'Local Food Bank'}
            onClick={() => setActiveChat('Local Food Bank')}
          />
          <ChatListItem 
            name="Homeless Shelter"
            message="We received your donation. Thank you!"
            time="Tuesday"
            unread={false}
            active={activeChat === 'Homeless Shelter'}
            onClick={() => setActiveChat('Homeless Shelter')}
          />
          <ChatListItem 
            name="School Lunch Program"
            message="Can you donate next week?"
            time="Monday"
            unread={true}
            active={activeChat === 'School Lunch Program'}
            onClick={() => setActiveChat('School Lunch Program')}
          />
          <ChatListItem 
            name="Senior Center"
            message="The fruits were very fresh. Our..."
            time="04/20"
            unread={false}
            active={activeChat === 'Senior Center'}
            onClick={() => setActiveChat('Senior Center')}
          />
        </div>
      </div>
      
      {/* Chat Content */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="px-6 py-4 bg-white border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center">
            <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
              <User size={20} />
            </div>
            <div className="ml-3">
              <h3 className="font-medium text-gray-800">{activeChat}</h3>
              <p className="text-xs text-gray-500">Non-profit organization • 0.8 miles away</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Info size={18} className="text-gray-500" />
            </button>
          </div>
        </div>
        
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50 space-y-4">
          <div className="flex items-center justify-center">
            <p className="text-xs text-gray-400 bg-white px-3 py-1 rounded-full">April 24, 2025</p>
          </div>
          
          <ReceivedMessage 
            message="Hello! We're running low on bread and pastries for our evening meal service. Do you have any available to donate today?"
            time="10:15 AM"
          />
          
          <SentMessage 
            message="Yes, I have some bread and pastries from my bakery that would otherwise go to waste. About 20 loaves and 30 pastries."
            time="10:25 AM"
          />
          
          <ReceivedMessage 
            message="That would be perfect! When would be a good time for pickup?"
            time="10:27 AM"
          />
          
          <SentMessage 
            message="I can have everything ready by 4:00 PM today. Does that work for you?"
            time="10:32 AM"
          />
          
          <ReceivedMessage 
            message="That works great. We'll send our volunteer, Sara, to pick up at 4:00 PM. She has a red van."
            time="10:40 AM"
          />
          
          <div className="flex items-center justify-center my-4">
            <p className="text-xs text-gray-400 bg-white px-3 py-1 rounded-full">2 hours later</p>
          </div>
          
          <ReceivedMessage 
            message="Thanks for the bread donation! Our clients really appreciated the fresh pastries."
            time="12:32 PM"
          />
        </div>
        
        {/* Chat Input */}
        <div className="px-6 py-4 bg-white border-t border-gray-200">
          <div className="flex items-center">
            <input 
              type="text" 
              placeholder="Type a message..." 
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="ml-3 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
              Send
            </button>
          </div>
          
          <div className="flex items-center mt-2 space-x-4">
            <button className="text-xs text-green-600 hover:text-green-700 flex items-center">
              <Plus size={14} className="mr-1" />
              Schedule Pickup
            </button>
            <button className="text-xs text-green-600 hover:text-green-700 flex items-center">
              <Plus size={14} className="mr-1" />
              Share Inventory
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Chat List Item Component
function ChatListItem({ name, message, time, unread, active, onClick }) {
  return (
    <div 
      className={`px-4 py-3 cursor-pointer ${active ? 'bg-green-50' : 'hover:bg-gray-50'}`}
      onClick={onClick}
    >
      <div className="flex items-start">
        <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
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

// Received Message Component
function ReceivedMessage({ message, time }) {
  return (
    <div className="flex items-end">
      <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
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

// Sent Message Component
function SentMessage({ message, time }) {
  return (
    <div className="flex items-end justify-end">
      <div className="max-w-3/4">
        <div className="bg-green-500 p-3 rounded-lg rounded-tr-none shadow-sm">
          <p className="text-white text-sm">{message}</p>
        </div>
        <p className="text-xs text-gray-400 mt-1 mr-1 text-right">{time}</p>
      </div>
    </div>
  );
}

// Analytics Page
function Analytics() {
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

// Analytics Trend Row Component
function TrendRow({ category, donated, demand, trend, recommendation, positive }) {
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
          demand === 'Very High' ? 'bg-red-100 text-red-700' : 
          demand === 'High' ? 'bg-orange-100 text-orange-700' : 
          demand === 'Medium' ? 'bg-blue-100 text-blue-700' : 
          'bg-gray-100 text-gray-700'
        }`}>
          {demand}
        </span>
      </td>
      <td className="px-4 py-4 whitespace-nowrap text-sm">
        <span className={`flex items-center ${
          positive === true ? 'text-green-600' : 
          positive === false ? 'text-red-600' : 
          'text-gray-600'
        }`}>
          {trend}
        </span>
      </td>
      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
        {recommendation}
      </td>
    </tr>
  );
}

// Profile Settings Component
function ProfileSettings() {
  const [user, setUser] = useState(authService.getCurrentUser());
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    organization: user?.organization || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const profileData = await userService.getProfile();
        setUser(profileData);
        setFormData(prev => ({
          ...prev,
          name: profileData.name,
          email: profileData.email,
          organization: profileData.organization
        }));
      } catch (err) {
        setError('Failed to load profile data');
      }
    };

    fetchUserProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      // Update profile information
      const updatedUser = await userService.updateProfile({
        name: formData.name,
        email: formData.email,
        organization: formData.organization
      });

      // If password fields are filled, update password
      if (formData.currentPassword && formData.newPassword) {
        if (formData.newPassword !== formData.confirmPassword) {
          throw new Error('New passwords do not match');
        }

        await userService.changePassword({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword
        });
      }

      setUser(updatedUser);
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      
      // Clear password fields
      setFormData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleProfilePictureChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append('avatar', file);

      const updatedUser = await userService.updateProfilePicture(formData);
      setUser(updatedUser);
      setSuccess('Profile picture updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update profile picture');
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Profile Settings</h1>
              <p className="text-gray-600">Manage your account settings and preferences</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <LogOut size={20} className="mr-2" />
              Logout
            </button>
          </div>

          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center space-x-6 mb-6">
              <div className="relative">
                <div className="h-24 w-24 rounded-full bg-blue-500 flex items-center justify-center overflow-hidden">
                  {user?.avatar ? (
                    <img 
                      src={`/uploads/avatars/${user.avatar}`} 
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-white text-2xl font-bold">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  )}
                </div>
                {isEditing && (
                  <label className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-md cursor-pointer">
                    <Camera size={16} className="text-gray-600" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleProfilePictureChange}
                    />
                  </label>
                )}
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800">{user?.name}</h3>
                <p className="text-gray-500">{user?.email}</p>
                <p className="text-sm text-gray-500 mt-1">{user?.userType === 'donor' ? 'Donor' : 'Recipient'}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isEditing || isLoading}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing || isLoading}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Organization
                </label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  disabled={!isEditing || isLoading}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-50"
                />
              </div>
            </div>

            {isEditing && (
              <div className="border-t border-gray-200 pt-6 mt-6">
                <h3 className="text-lg font-medium text-gray-800 mb-4">Change Password</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Current Password
                    </label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-4">
              {isEditing ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    disabled={isLoading}
                    className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
                  >
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                  Edit Profile
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

