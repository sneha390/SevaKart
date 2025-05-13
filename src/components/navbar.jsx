import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <nav className="bg-white fixed w-full z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
                    <span className="text-white font-bold">SK</span>
                  </div>
                  <span className="ml-3 text-xl font-semibold text-gray-800">SevaKart</span>
                </div>
              </Link>
            </div>
            {/* Desktop menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-green-500">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-green-500">How It Works</a>
              <a href="#impact" className="text-gray-600 hover:text-green-500">Impact</a>
              <a href="#testimonials" className="text-gray-600 hover:text-green-500">Testimonials</a>
              <a href="#order-food" className="text-gray-600 hover:text-green-500">Order Food</a>
              <button className="bg-white text-green-500 border border-green-500 px-4 py-2 rounded-lg hover:bg-green-50">
                <Link to="/login">Log In</Link>
              </button>
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                <Link to="/signup">Sign Up</Link>
              </button>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-500 hover:text-gray-800 focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg pt-2 pb-4 px-4">
            <div className="space-y-3">
              <a href="#features" className="block text-gray-600 hover:text-green-500 py-2" onClick={() => setIsMenuOpen(false)}>
                Features
              </a>
              <a href="#how-it-works" className="block text-gray-600 hover:text-green-500 py-2" onClick={() => setIsMenuOpen(false)}>
                How It Works
              </a>
              <a href="#impact" className="block text-gray-600 hover:text-green-500 py-2" onClick={() => setIsMenuOpen(false)}>
                Impact
              </a>
              <a href="#testimonials" className="block text-gray-600 hover:text-green-500 py-2" onClick={() => setIsMenuOpen(false)}>
                Testimonials
              </a>
              <a href="#order-food" className="block text-gray-600 hover:text-green-500 py-2" onClick={() => setIsMenuOpen(false)}>
                Order Food
              </a>
              <div className="pt-4 flex flex-col space-y-3">
                <button className="w-full bg-white text-green-500 border border-green-500 px-4 py-2 rounded-lg hover:bg-green-50">
                  <Link to="/login">Log In</Link>
                </button>
                <button className="w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                  <Link to="/signup">Sign Up</Link>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

    );
}