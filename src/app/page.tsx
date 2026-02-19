'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Dashboard from '@/components/Dashboard';
import { useExpenses } from '@/hooks/useExpenses';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'expenses'>(
    'dashboard'
  );
  const {
    expenses,
    allExpenses,
    loaded,
    filters,
    setFilters,
    addExpense,
    updateExpense,
    deleteExpense,
    totalSpending,
    monthlySpending,
    categoryTotals,
    monthlyTotals,
  } = useExpenses();

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-gray-500">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Dashboard
          expenses={expenses}
          allExpenses={allExpenses}
          filters={filters}
          setFilters={setFilters}
          addExpense={addExpense}
          updateExpense={updateExpense}
          deleteExpense={deleteExpense}
          totalSpending={totalSpending}
          monthlySpending={monthlySpending}
          categoryTotals={categoryTotals}
          monthlyTotals={monthlyTotals}
          activeTab={activeTab}
        />
      </main>
    </div>
  );
}
