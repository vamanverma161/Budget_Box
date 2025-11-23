'use client';

import React, { useState } from 'react';
import BudgetForm from "@/components/BudgetForm";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import SyncStatus from "@/components/SyncStatus";
import ProtectedRoute from "@/components/ProtectedRoute";
import Header from "@/components/Header";

export default function Home() {
  const [activeTab, setActiveTab] = useState('planner');

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8 text-center animate-fade-in">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome to BudgetBox</h1>
            <p className="text-gray-600">Your personal finance management solution</p>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white rounded-xl p-1 shadow-md">
              <button
                onClick={() => setActiveTab('planner')}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === 'planner'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Budget Planner
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === 'analytics'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Analytics
              </button>
            </div>
          </div>
          
          {/* Tab Content */}
          <div className="transition-all duration-300 ease-in-out">
            {activeTab === 'planner' ? <BudgetForm /> : <AnalyticsDashboard />}
          </div>
          
          <SyncStatus />
          
          <div className="mt-12 text-center text-gray-500 text-sm animate-fade-in">
            <p>BudgetBox v1.0 · Local-First Budget Management</p>
            <p className="mt-1">All data is automatically saved locally</p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}