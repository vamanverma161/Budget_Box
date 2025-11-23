/**
 * Calculate analytics data from budget form data
 * @param {Object} budget - The budget data
 * @param {number} budget.income - Monthly income
 * @param {number} budget.bills - Bills amount
 * @param {number} budget.food - Food expenses
 * @param {number} budget.transport - Transport costs
 * @param {number} budget.subscriptions - Subscription costs
 * @param {number} budget.miscellaneous - Miscellaneous expenses
 * @returns {Object} Analytics data
 */
export const calculateAnalytics = (budget) => {
  // Provide default values if budget is empty
  const {
    income = 5000,
    bills = 1500,
    food = 800,
    transport = 300,
    subscriptions = 200,
    miscellaneous = 100
  } = budget || {};

  const totalExpenses = bills + food + transport + subscriptions + miscellaneous;
  const burnRate = income > 0 ? totalExpenses / income : 0;
  const savingsPotential = income - totalExpenses;
  
  // Simple prediction: if expenses exceed income, show negative balance
  const monthEndPrediction = income - totalExpenses;
  
  const categoryBreakdown = {
    bills: bills,
    food: food,
    transport: transport,
    subscriptions: subscriptions,
    miscellaneous: miscellaneous
  };

  const anomalyWarnings = [];
  
  // Rule-based anomaly detection
  if (income > 0) {
    const subscriptionsPercentage = subscriptions / income;
    if (subscriptionsPercentage > 0.3) {
      anomalyWarnings.push(`Subscriptions are ${(subscriptionsPercentage * 100).toFixed(0)}% of your income — too high!`);
    }
    
    const foodPercentage = food / income;
    if (foodPercentage > 0.4) {
      anomalyWarnings.push(`Food expenses are ${(foodPercentage * 100).toFixed(0)}% of your income — consider reducing.`);
    }
    
    if (savingsPotential < 0) {
      anomalyWarnings.push('You are overspending! Your expenses exceed your income.');
    }
  }

  return {
    totalExpenses,
    burnRate,
    savingsPotential,
    monthEndPrediction,
    categoryBreakdown,
    anomalyWarnings
  };
};