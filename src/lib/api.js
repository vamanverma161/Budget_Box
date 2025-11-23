const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

// Mock user ID for demo purposes
const DEMO_USER_ID = 'demo-user-123';

export const syncBudgetToServer = async (budgetData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/budget/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...budgetData,
        userId: DEMO_USER_ID,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to sync budget to server:', error);
    return { success: false, error: error.message || 'Unknown error' };
  }
};

export const getLatestBudgetFromServer = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/budget/latest?userId=${DEMO_USER_ID}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to fetch latest budget from server:', error);
    return { success: false, error: error.message || 'Unknown error' };
  }
};