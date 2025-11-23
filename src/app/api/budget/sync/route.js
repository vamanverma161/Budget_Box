import { NextResponse } from 'next/server';
import { budgetStorage } from '@/lib/budgetData';

export async function POST(request) {
  try {
    const budgetData = await request.json();
    
    // Validate required fields
    if (!budgetData.userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }
    
    // Store the budget data
    const savedBudget = budgetStorage.save(budgetData.userId, budgetData);
    
    return NextResponse.json({
      success: true,
      message: 'Budget synced successfully',
      data: savedBudget
    });
  } catch (error) {
    console.error('Error syncing budget:', error);
    return NextResponse.json(
      { error: 'Failed to sync budget' },
      { status: 500 }
    );
  }
}