import { calculateAnalytics } from '../analytics';

describe('Analytics Calculations', () => {
  test('calculates basic metrics correctly', () => {
    const budget = {
      income: 5000,
      bills: 1500,
      food: 800,
      transport: 300,
      subscriptions: 200,
      miscellaneous: 100
    };

    const analytics = calculateAnalytics(budget);
    
    expect(analytics.totalExpenses).toBe(2900);
    expect(analytics.burnRate).toBeCloseTo(0.58); // 2900/5000
    expect(analytics.savingsPotential).toBe(2100); // 5000-2900
    expect(analytics.monthEndPrediction).toBe(2100);
  });

  test('handles zero income', () => {
    const budget = {
      income: 0,
      bills: 100,
      food: 100,
      transport: 100,
      subscriptions: 100,
      miscellaneous: 100
    };

    const analytics = calculateAnalytics(budget);
    
    expect(analytics.burnRate).toBe(0);
    expect(analytics.savingsPotential).toBe(-500);
  });

  test('generates anomaly warnings for high subscriptions', () => {
    const budget = {
      income: 1000,
      bills: 300,
      food: 200,
      transport: 100,
      subscriptions: 400, // 40% of income - should trigger warning
      miscellaneous: 50
    };

    const analytics = calculateAnalytics(budget);
    
    expect(analytics.anomalyWarnings).toContain(
      'Subscriptions are 40% of your income — too high!'
    );
  });

  test('generates anomaly warnings for high food expenses', () => {
    const budget = {
      income: 1000,
      bills: 200,
      food: 500, // 50% of income - should trigger warning
      transport: 50,
      subscriptions: 100,
      miscellaneous: 50
    };

    const analytics = calculateAnalytics(budget);
    
    expect(analytics.anomalyWarnings).toContain(
      'Food expenses are 50% of your income — consider reducing.'
    );
  });

  test('generates overspending warning', () => {
    const budget = {
      income: 1000,
      bills: 500,
      food: 400,
      transport: 300,
      subscriptions: 200,
      miscellaneous: 100
    };

    const analytics = calculateAnalytics(budget);
    
    expect(analytics.anomalyWarnings).toContain(
      'You are overspending! Your expenses exceed your income.'
    );
  });

  test('provides category breakdown', () => {
    const budget = {
      income: 3000,
      bills: 1000,
      food: 500,
      transport: 200,
      subscriptions: 300,
      miscellaneous: 100
    };

    const analytics = calculateAnalytics(budget);
    
    expect(analytics.categoryBreakdown.bills).toBe(1000);
    expect(analytics.categoryBreakdown.food).toBe(500);
    expect(analytics.categoryBreakdown.transport).toBe(200);
    expect(analytics.categoryBreakdown.subscriptions).toBe(300);
    expect(analytics.categoryBreakdown.miscellaneous).toBe(100);
  });
});