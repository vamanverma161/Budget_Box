'use client';

import React, { useEffect, useState } from 'react';
import { useBudgetStore } from '@/lib/store';
import BudgetInput from './BudgetInput';

const BudgetForm = () => {
  const { budget, setBudgetField, loadLocalBudget } = useBudgetStore();
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    // Load any saved budget data when component mounts
    loadLocalBudget();
  }, [loadLocalBudget]);

  const handleFieldChange = (field) => (value) => {
    setBudgetField(field, value);
  };

  const handleSectionHover = (section) => {
    setActiveSection(section);
  };

  const handleSectionLeave = () => {
    setActiveSection(null);
  };

  const totalExpenses = 
    budget.bills + 
    budget.food + 
    budget.transport + 
    budget.subscriptions + 
    budget.miscellaneous;

  const netSavings = budget.income - totalExpenses;

  // Function to determine if a section should have a highlight effect
  const getSectionClass = (sectionName) => {
    const baseClass = "p-6 rounded-xl border transition-all duration-300 ease-in-out";
    const highlightClass = "shadow-lg transform scale-[1.01]";
    
    if (activeSection === sectionName) {
      return `${baseClass} ${highlightClass}`;
    }
    return baseClass;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-4xl mx-auto transition-all duration-300 hover:shadow-xl">
      <div className="text-center mb-8 animate-fade-in">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Monthly Budget Planner</h2>
        <p className="text-gray-600">Track your income and expenses</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div 
            className={getSectionClass('income')}
            onMouseEnter={() => handleSectionHover('income')}
            onMouseLeave={handleSectionLeave}
            style={{
              background: 'linear-gradient(135deg, #eff6ff 0%, #c7d2fe 100%)',
              borderColor: activeSection === 'income' ? '#4f46e5' : '#dbeafe'
            }}
          >
            <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center">
              <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
              </svg>
              Income
            </h3>
            <BudgetInput
              label="Monthly Income"
              value={budget.income}
              onChange={handleFieldChange('income')}
            />
          </div>
          
          <div 
            className={getSectionClass('fixed-expenses')}
            onMouseEnter={() => handleSectionHover('fixed-expenses')}
            onMouseLeave={handleSectionLeave}
            style={{
              background: 'linear-gradient(135deg, #f0fdf4 0%, #bbf7d0 100%)',
              borderColor: activeSection === 'fixed-expenses' ? '#16a34a' : '#dcfce7'
            }}
          >
            <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
              <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
              </svg>
              Fixed Expenses
            </h3>
            <BudgetInput
              label="Bills (Rent, EMI, Utilities)"
              value={budget.bills}
              onChange={handleFieldChange('bills')}
            />
          </div>
          
          <div 
            className={getSectionClass('variable-expenses')}
            onMouseEnter={() => handleSectionHover('variable-expenses')}
            onMouseLeave={handleSectionLeave}
            style={{
              background: 'linear-gradient(135deg, #fffbeb 0%, #fde68a 100%)',
              borderColor: activeSection === 'variable-expenses' ? '#ca8a04' : '#fef3c7'
            }}
          >
            <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center">
              <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
              </svg>
              Variable Expenses
            </h3>
            <BudgetInput
              label="Food & Groceries"
              value={budget.food}
              onChange={handleFieldChange('food')}
            />
            
            <BudgetInput
              label="Transportation"
              value={budget.transport}
              onChange={handleFieldChange('transport')}
            />
          </div>
        </div>
        
        <div className="space-y-6">
          <div 
            className={getSectionClass('subscriptions')}
            onMouseEnter={() => handleSectionHover('subscriptions')}
            onMouseLeave={handleSectionLeave}
            style={{
              background: 'linear-gradient(135deg, #faf5ff 0%, #ddd6fe 100%)',
              borderColor: activeSection === 'subscriptions' ? '#7c3aed' : '#ede9fe'
            }}
          >
            <h3 className="text-lg font-semibold text-purple-800 mb-4 flex items-center">
              <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 13.047 14.01c-.04.3-.068.598-.068.9a2 2 0 11-4 0c0-.302-.028-.6-.068-.9L7.854 7.2 9.033 2.744A1 1 0 0110 2h2zm-2 12a1 1 0 100-2 1 1 0 000 2zm1-7a1 1 0 10-2 0v4a1 1 0 102 0V7z" clipRule="evenodd" />
              </svg>
              Subscriptions
            </h3>
            <BudgetInput
              label="Subscriptions"
              value={budget.subscriptions}
              onChange={handleFieldChange('subscriptions')}
            />
          </div>
          
          <div 
            className={getSectionClass('miscellaneous')}
            onMouseEnter={() => handleSectionHover('miscellaneous')}
            onMouseLeave={handleSectionLeave}
            style={{
              background: 'linear-gradient(135deg, #fff1f2 0%, #fecdd3 100%)',
              borderColor: activeSection === 'miscellaneous' ? '#e11d48' : '#ffe4e6'
            }}
          >
            <h3 className="text-lg font-semibold text-rose-800 mb-4 flex items-center">
              <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
              </svg>
              Miscellaneous
            </h3>
            <BudgetInput
              label="Miscellaneous"
              value={budget.miscellaneous}
              onChange={handleFieldChange('miscellaneous')}
            />
          </div>
          
          <div 
            className={getSectionClass('summary')}
            onMouseEnter={() => handleSectionHover('summary')}
            onMouseLeave={handleSectionLeave}
            style={{
              background: 'linear-gradient(135deg, #f0f9ff 0%, #bae6fd 100%)',
              borderColor: activeSection === 'summary' ? '#0ea5e9' : '#e0f2fe'
            }}
          >
            <h3 className="text-lg font-semibold text-cyan-800 mb-4 flex items-center">
              <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
              Financial Summary
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-white rounded-lg border transition-all duration-300 hover:shadow-md">
                <span className="font-medium text-gray-700">Total Expenses:</span>
                <span className="font-bold text-lg text-gray-900">₹{totalExpenses.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg border transition-all duration-300 hover:shadow-md">
                <span className="font-medium text-gray-700">Net Savings:</span>
                <span className={`font-bold text-lg ${netSavings >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{netSavings.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg border transition-all duration-300 hover:shadow-md">
                <span className="font-medium text-gray-700">Savings Rate:</span>
                <span className={`font-bold text-lg ${netSavings >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {budget.income > 0 ? ((netSavings / budget.income) * 100).toFixed(1) : '0.0'}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetForm;