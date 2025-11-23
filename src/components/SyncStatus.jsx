'use client';

import React, { useEffect, useState } from 'react';
import { useBudgetStore } from '@/lib/store';
import { syncBudgetToServer } from '@/lib/api';

const SyncStatus = () => {
  const { syncStatus, isOnline, checkNetworkStatus, updateSyncStatus, budget } = useBudgetStore();
  const [isHovered, setIsHovered] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    // Check network status on component mount
    checkNetworkStatus();
    
    // Add event listeners for online/offline events
    window.addEventListener('online', checkNetworkStatus);
    window.addEventListener('offline', checkNetworkStatus);
    
    return () => {
      window.removeEventListener('online', checkNetworkStatus);
      window.removeEventListener('offline', checkNetworkStatus);
    };
  }, [checkNetworkStatus]);

  const handleSync = async () => {
    if (syncStatus.status === 'SYNCED' || !isOnline) return;
    
    setIsSyncing(true);
    updateSyncStatus({ status: 'SYNC_PENDING' });
    
    try {
      const result = await syncBudgetToServer(budget);
      
      if (result.success) {
        updateSyncStatus({ 
          status: 'SYNCED',
          lastSynced: new Date()
        });
      } else {
        // Keep as SYNC_PENDING if failed
        console.error('Sync failed:', result.error);
      }
    } catch (error) {
      console.error('Sync error:', error);
      // Keep as SYNC_PENDING if failed
    } finally {
      setIsSyncing(false);
    }
  };

  const getStatusColor = () => {
    switch (syncStatus.status) {
      case 'LOCAL_ONLY':
        return 'bg-gray-500';
      case 'SYNC_PENDING':
        return 'bg-amber-500';
      case 'SYNCED':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = () => {
    switch (syncStatus.status) {
      case 'LOCAL_ONLY':
        return 'Local Only';
      case 'SYNC_PENDING':
        return 'Sync Pending';
      case 'SYNCED':
        return 'Synced';
      default:
        return 'Unknown';
    }
  };

  const getStatusIcon = () => {
    if (isSyncing) {
      return (
        <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      );
    }

    switch (syncStatus.status) {
      case 'LOCAL_ONLY':
        return (
          <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4 4 0 003 15z" />
          </svg>
        );
      case 'SYNC_PENDING':
        return (
          <svg className="h-4 w-4 animate-pulse" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        );
      case 'SYNCED':
        return (
          <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 flex items-center space-x-3 bg-white rounded-xl shadow-lg p-3 z-50 border border-gray-200 transition-all duration-300 hover:shadow-xl">
      {/* Status Indicator */}
      <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 transition-all duration-300 hover:bg-gray-200">
        <div className={`w-3 h-3 rounded-full ${getStatusColor()} mr-2 flex items-center justify-center transition-all duration-300`}>
          {getStatusIcon()}
        </div>
        <span className="text-sm font-medium text-gray-700 transition-colors duration-300">
          {getStatusText()}
        </span>
      </div>
      
      {/* Network Status */}
      <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 transition-all duration-300 hover:bg-gray-200">
        <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'} mr-2 transition-all duration-300`}></div>
        <span className="text-xs text-gray-600 transition-colors duration-300">
          {isOnline ? 'Online' : 'Offline'}
        </span>
      </div>
      
      {/* Sync Button */}
      <button
        onClick={handleSync}
        disabled={!isOnline || syncStatus.status === 'SYNCED' || isSyncing}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`flex items-center px-3 py-2 text-sm rounded-lg transition-all duration-300 transform ${
          !isOnline || syncStatus.status === 'SYNCED' || isSyncing
            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
            : `bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 ${
                isHovered ? 'shadow-lg' : 'shadow-md'
              }`
        }`}
      >
        <svg className="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        {isSyncing ? 'Syncing...' : 'Sync'}
      </button>
    </div>
  );
};

export default SyncStatus;