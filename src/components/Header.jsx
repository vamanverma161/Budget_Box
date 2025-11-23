'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

const Header = () => {
  const { logout, isLoading } = useAuth();
  const [isHovered, setIsHovered] = useState(false);

  if (isLoading) {
    return (
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-lg animate-pulse">
                <div className="h-8 w-8 bg-gray-200 rounded"></div>
              </div>
              <div>
                <div className="h-6 w-32 bg-white bg-opacity-30 rounded animate-pulse"></div>
                <div className="h-4 w-48 bg-white bg-opacity-20 rounded mt-2 animate-pulse"></div>
              </div>
            </div>
            
            <div className="h-10 w-24 bg-white bg-opacity-20 rounded-lg animate-pulse"></div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3 animate-fade-in">
            <div className="bg-white p-2 rounded-lg transform transition-transform duration-300 hover:rotate-6">
              <svg className="h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">BudgetBox</h1>
              <p className="text-indigo-200 text-sm">Local-First Budget Management</p>
            </div>
          </div>
          
          <button
            onClick={logout}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex items-center space-x-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white py-2 px-4 rounded-lg transition-all duration-300 backdrop-blur-sm transform hover:scale-105 active:scale-95"
            style={{
              boxShadow: isHovered ? '0 10px 25px rgba(0, 0, 0, 0.2)' : '0 4px 6px rgba(0, 0, 0, 0.1)',
              transform: isHovered ? 'translateY(-2px)' : 'none'
            }}
          >
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;