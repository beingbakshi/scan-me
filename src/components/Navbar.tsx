
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/lovable-uploads/f0a94130-992a-4b25-a657-b2f517944a5d.png" 
              alt="QuickDVC Logo" 
              className="w-10 h-10"
            />
            <span className="text-xl font-semibold text-gray-900">QuickDVC</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <button className="text-gray-600 hover:text-gray-900 transition-colors">
                Product
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link to="/create-card" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                  Digital Cards
                </Link>
                <Link to="/qr-generator" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                  QR Generator
                </Link>
              </div>
            </div>
            <div className="relative group">
              <button className="text-gray-600 hover:text-gray-900 transition-colors">
                Support
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link to="/help" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                  Help Center
                </Link>
                <Link to="/contact" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                  Contact
                </Link>
                <Link to="/privacy" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                  Privacy
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <Link 
              to="/create-card" 
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
