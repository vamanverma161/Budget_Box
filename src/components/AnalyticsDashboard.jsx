'use client';

import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useBudgetStore } from '@/lib/store';
import { calculateAnalytics } from '@/lib/analytics';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];
const BAR_COLORS = ['#60A5FA', '#34D399', '#FBBF24', '#A78BFA', '#F472B6'];

const AnalyticsDashboard = () => {
  const { budget } = useBudgetStore();
  const [analytics, setAnalytics] = useState(null);
  const [activeChartIndex, setActiveChartIndex] = useState(null);
  const [activeMetric, setActiveMetric] = useState(null);

  useEffect(() => {
    // Calculate analytics whenever budget changes
    const calculatedAnalytics = calculateAnalytics(budget);
    setAnalytics(calculatedAnalytics);
  }, [budget]);

  if (!analytics) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-6xl mx-auto mt-8 animate-pulse">
        <div className="flex justify-center items-center h-64">
          <div className="rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 animate-spin"></div>
        </div>
      </div>
    );
  }

  // Prepare data for pie chart
  const chartData = [
    { name: 'Bills', value: analytics.categoryBreakdown.bills },
    { name: 'Food', value: analytics.categoryBreakdown.food },
    { name: 'Transport', value: analytics.categoryBreakdown.transport },
    { name: 'Subscriptions', value: analytics.categoryBreakdown.subscriptions },
    { name: 'Miscellaneous', value: analytics.categoryBreakdown.miscellaneous },
  ].filter(item => item.value > 0); // Only show categories with values

  // Prepare data for bar chart
  const barChartData = [
    { name: 'Income', value: budget.income },
    { name: 'Expenses', value: analytics.totalExpenses },
    { name: 'Savings', value: analytics.savingsPotential },
  ];

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-800">{`${label}`}</p>
          <p className="text-gray-600">{`Amount: ₹${payload[0].value.toLocaleString()}`}</p>
        </div>
      );
    }
    return null;
  };

  // Handle chart segment hover
  const handlePieHover = (data, index) => {
    setActiveChartIndex(index);
  };

  // Handle metric card hover
  const handleMetricHover = (metric) => {
    setActiveMetric(metric);
  };

  // Handle hover leave
  const handleHoverLeave = () => {
    setActiveChartIndex(null);
    setActiveMetric(null);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-6xl mx-auto mt-8 transition-all duration-300 hover:shadow-xl">
      <div className="text-center mb-8 animate-fade-in">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Financial Analytics</h2>
        <p className="text-gray-600">Insights into your spending patterns</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-8">
          <div 
            className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100 transition-all duration-300 hover:shadow-lg"
            onMouseEnter={() => handleMetricHover('distribution')}
            onMouseLeave={handleHoverLeave}
            style={{
              borderColor: activeMetric === 'distribution' ? '#6366f1' : '#dbeafe',
              transform: activeMetric === 'distribution' ? 'translateY(-5px)' : 'none'
            }}
          >
            <h3 className="text-xl font-semibold text-indigo-800 mb-6 flex items-center">
              <svg className="h-6 w-6 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Expense Distribution
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    onMouseEnter={handlePieHover}
                    onMouseLeave={handleHoverLeave}
                  >
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]} 
                        stroke={activeChartIndex === index ? '#fff' : 'none'}
                        strokeWidth={activeChartIndex === index ? 2 : 0}
                        opacity={activeChartIndex !== null && activeChartIndex !== index ? 0.5 : 1}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div 
            className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-xl border border-cyan-100 transition-all duration-300 hover:shadow-lg"
            onMouseEnter={() => handleMetricHover('overview')}
            onMouseLeave={handleHoverLeave}
            style={{
              borderColor: activeMetric === 'overview' ? '#0ea5e9' : '#cffafe',
              transform: activeMetric === 'overview' ? 'translateY(-5px)' : 'none'
            }}
          >
            <h3 className="text-xl font-semibold text-cyan-800 mb-6 flex items-center">
              <svg className="h-6 w-6 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Financial Overview
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barChartData}
                  margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="value" 
                    fill="#3B82F6"
                    onMouseEnter={(data, index) => setActiveChartIndex(index)}
                    onMouseLeave={handleHoverLeave}
                  >
                    {barChartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={BAR_COLORS[index % BAR_COLORS.length]} 
                        opacity={activeChartIndex !== null && activeChartIndex !== index ? 0.5 : 1}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        
        {/* Metrics Section */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div 
              className="bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100 transition-all duration-300 hover:shadow-lg cursor-pointer"
              onMouseEnter={() => handleMetricHover('burn-rate')}
              onMouseLeave={handleHoverLeave}
              style={{
                borderColor: activeMetric === 'burn-rate' ? '#4f46e5' : '#dbeafe',
                transform: activeMetric === 'burn-rate' ? 'translateY(-3px)' : 'none'
              }}
            >
              <div className="flex items-center">
                <div className="p-3 rounded-lg bg-blue-100">
                  <svg className="h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-blue-800">Burn Rate</h4>
                  <p className="text-2xl font-bold text-blue-600 mt-1">
                    {(analytics.burnRate * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
              <p className="text-xs text-blue-700 mt-2">
                Expenses as % of income
              </p>
            </div>
            
            <div 
              className="bg-gradient-to-r from-green-50 to-emerald-50 p-5 rounded-xl border border-green-100 transition-all duration-300 hover:shadow-lg cursor-pointer"
              onMouseEnter={() => handleMetricHover('savings')}
              onMouseLeave={handleHoverLeave}
              style={{
                borderColor: activeMetric === 'savings' ? '#16a34a' : '#dcfce7',
                transform: activeMetric === 'savings' ? 'translateY(-3px)' : 'none'
              }}
            >
              <div className="flex items-center">
                <div className="p-3 rounded-lg bg-green-100">
                  <svg className="h-6 w-6 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-green-800">Savings Potential</h4>
                  <p className={`text-2xl font-bold mt-1 ${analytics.savingsPotential >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{analytics.savingsPotential.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              <p className="text-xs text-green-700 mt-2">
                Income minus expenses
              </p>
            </div>
            
            <div 
              className="bg-gradient-to-r from-purple-50 to-violet-50 p-5 rounded-xl border border-purple-100 transition-all duration-300 hover:shadow-lg cursor-pointer"
              onMouseEnter={() => handleMetricHover('expenses')}
              onMouseLeave={handleHoverLeave}
              style={{
                borderColor: activeMetric === 'expenses' ? '#7c3aed' : '#ede9fe',
                transform: activeMetric === 'expenses' ? 'translateY(-3px)' : 'none'
              }}
            >
              <div className="flex items-center">
                <div className="p-3 rounded-lg bg-purple-100">
                  <svg className="h-6 w-6 text-purple-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-purple-800">Total Expenses</h4>
                  <p className="text-2xl font-bold text-purple-600 mt-1">
                    ₹{analytics.totalExpenses.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              <p className="text-xs text-purple-700 mt-2">
                Monthly spending
              </p>
            </div>
            
            <div 
              className="bg-gradient-to-r from-amber-50 to-yellow-50 p-5 rounded-xl border border-amber-100 transition-all duration-300 hover:shadow-lg cursor-pointer"
              onMouseEnter={() => handleMetricHover('prediction')}
              onMouseLeave={handleHoverLeave}
              style={{
                borderColor: activeMetric === 'prediction' ? '#ca8a04' : '#fef3c7',
                transform: activeMetric === 'prediction' ? 'translateY(-3px)' : 'none'
              }}
            >
              <div className="flex items-center">
                <div className="p-3 rounded-lg bg-amber-100">
                  <svg className="h-6 w-6 text-amber-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-amber-800">Month-End Prediction</h4>
                  <p className={`text-2xl font-bold mt-1 ${analytics.monthEndPrediction >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{analytics.monthEndPrediction.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              <p className="text-xs text-amber-700 mt-2">
                Projected balance
              </p>
            </div>
          </div>
          
          {/* Anomaly Warnings */}
          {analytics.anomalyWarnings.length > 0 && (
            <div 
              className="bg-gradient-to-r from-red-50 to-orange-50 p-5 rounded-xl border border-red-200 transition-all duration-300 hover:shadow-lg"
              onMouseEnter={() => handleMetricHover('alerts')}
              onMouseLeave={handleHoverLeave}
              style={{
                borderColor: activeMetric === 'alerts' ? '#dc2626' : '#fecaca',
                transform: activeMetric === 'alerts' ? 'translateY(-3px)' : 'none'
              }}
            >
              <h4 className="text-lg font-semibold text-red-800 mb-3 flex items-center">
                <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Financial Alerts
              </h4>
              <ul className="space-y-2">
                {analytics.anomalyWarnings.map((warning, index) => (
                  <li key={index} className="flex items-start animate-pulse-warning">
                    <svg className="h-5 w-5 text-red-500 mt-0.5 mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-red-700">{warning}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;