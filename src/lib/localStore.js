import localforage from 'localforage';

// Initialize LocalForage
const budgetStore = localforage.createInstance({
  name: 'BudgetBox',
  storeName: 'budgets'
});

const syncStatusStore = localforage.createInstance({
  name: 'BudgetBox',
  storeName: 'syncStatus'
});

// Budget storage functions
export const saveBudgetLocally = async (budget) => {
  try {
    await budgetStore.setItem('currentBudget', budget);
    return true;
  } catch (error) {
    console.error('Error saving budget locally:', error);
    return false;
  }
};

export const getLocalBudget = async () => {
  try {
    const budget = await budgetStore.getItem('currentBudget');
    return budget || null;
  } catch (error) {
    console.error('Error retrieving budget from local storage:', error);
    return null;
  }
};

export const clearLocalBudget = async () => {
  try {
    await budgetStore.removeItem('currentBudget');
    return true;
  } catch (error) {
    console.error('Error clearing local budget:', error);
    return false;
  }
};

// Sync status functions
export const saveSyncStatus = async (status) => {
  try {
    await syncStatusStore.setItem('syncStatus', status);
    return true;
  } catch (error) {
    console.error('Error saving sync status:', error);
    return false;
  }
};

export const getSyncStatus = async () => {
  try {
    const status = await syncStatusStore.getItem('syncStatus');
    return status || null;
  } catch (error) {
    console.error('Error retrieving sync status:', error);
    return null;
  }
};

export const clearSyncStatus = async () => {
  try {
    await syncStatusStore.removeItem('syncStatus');
    return true;
  } catch (error) {
    console.error('Error clearing sync status:', error);
    return false;
  }
};