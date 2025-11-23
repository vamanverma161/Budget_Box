import { NextResponse } from 'next/server';
import { budgetStorage } from '@/lib/budgetData';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    // Validate required fields
    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }
    
    // Retrieve the latest budget for the user
    const budget = budgetStorage.get(userId);
    
    if (!budget) {
      return NextResponse.json(
        { error: 'No budget found for this user' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: budget
    });
  } catch (error) {
    console.error('Error fetching budget:', error);
    return NextResponse.json(
      { error: 'Failed to fetch budget' },
      { status: 500 }
    );
  }
}