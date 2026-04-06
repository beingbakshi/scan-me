
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="text-xl font-medium text-gray-900 dark:text-white mb-4 block">
              QuickDVC
            </Link>
            <p className="text-gray-500 dark:text-zinc-400 mb-6 max-w-md leading-relaxed">
              Create professional digital business cards and QR codes. 
              Simple, modern, and always accessible.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300 transition-colors text-sm">
                Twitter
              </a>
              <a href="#" className="text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300 transition-colors text-sm">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-medium text-gray-900 dark:text-white mb-4">Product</h3>
            <ul className="space-y-3">
              <li><Link to="/create-card" className="text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-white transition-colors text-sm">Create Card</Link></li>
              <li><Link to="/qr-generator" className="text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-white transition-colors text-sm">QR Generator</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-medium text-gray-900 dark:text-white mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/help" className="text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-white transition-colors text-sm">Help Center</Link></li>
              <li><Link to="/contact" className="text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-white transition-colors text-sm">Contact</Link></li>
              <li><Link to="/privacy" className="text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-white transition-colors text-sm">Privacy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-white/10 mt-12 pt-8">
          <p className="text-center text-gray-400 dark:text-zinc-500 text-sm">
            © 2024 QuickDVC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
