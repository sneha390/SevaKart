import React, { useState } from 'react';
import { Search, User, Info, Plus, MessageCircle } from 'lucide-react';
import ChatListItem from './ChatListItem';
import ReceivedMessage from './ReceivedMessage';
import SentMessage from './SentMessage';

export default function ChatInterface() {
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