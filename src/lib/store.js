import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { saveBudgetLocally, getLocalBudget, saveSyncStatus, getSyncStatus } from './localStore';

const defaultBudget = {
  income: 5000,
  bills: 1500,
  food: 800,
  transport: 300,
  subscriptions: 200,
  miscellaneous: 100
};

const defaultSyncStatus = {
  status: 'LOCAL_ONLY'
};

export const useBudgetStore = create(
  persist(
    (set, get) => ({
      budget: defaultBudget,
      syncStatus: defaultSyncStatus,
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      
      setBudgetField: async (field, value) => {
        const updatedBudget = {
          ...get().budget,
          [field]: value
        };
        
        set({ budget: updatedBudget });
        
        // Save to local storage
        await saveBudgetLocally(updatedBudget);
        
        // Update sync status to pending
        const currentStatus = get().syncStatus;
        if (currentStatus.status === 'SYNCED') {
          set({ 
            syncStatus: { 
              ...currentStatus, 
              status: 'SYNC_PENDING' 
            } 
          });
          
          // Save sync status
          await saveSyncStatus({ 
            ...currentStatus, 
            status: 'SYNC_PENDING' 
          });
        }
      },
      
      loadLocalBudget: async () => {
        const localBudget = await getLocalBudget();
        const localSyncStatus = await getSyncStatus();
        
        if (localBudget && typeof localBudget === 'object') {
          set({ budget: { ...defaultBudget, ...localBudget } });
        }
        
        if (localSyncStatus && typeof localSyncStatus === 'object') {
          set({ syncStatus: { ...defaultSyncStatus, ...localSyncStatus } });
        }
      },
      
      updateSyncStatus: async (status) => {
        set({ syncStatus: status });
        await saveSyncStatus(status);
      },
      
      checkNetworkStatus: () => {
        if (typeof window !== 'undefined') {
          const online = navigator.onLine;
          set({ isOnline: online });
          
          // If we're back online and have pending sync, trigger sync
          if (online && get().syncStatus.status === 'SYNC_PENDING') {
            // In a real app, this would trigger the sync process
            console.log('Back online - sync pending');
          }
        }
      }
    }),
    {
      name: 'budget-storage',
      partialize: (state) => ({ 
        budget: state.budget,
        syncStatus: state.syncStatus
      })
    }
  )
);