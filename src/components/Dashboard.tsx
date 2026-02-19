'use client';

import { useState } from 'react';
import { Expense, ExpenseFilters, CategoryTotal, MonthlyTotal } from '@/types';
import SummaryCards from './SummaryCards';
import SpendingChart from './SpendingChart';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import FilterBar from './FilterBar';
import Modal from './Modal';
import { exportToCSV } from '@/utils/export';

interface DashboardProps {
  expenses: Expense[];
  allExpenses: Expense[];
  filters: ExpenseFilters;
  setFilters: (filters: ExpenseFilters) => void;
  addExpense: (data: Omit<Expense, 'id' | 'createdAt'>) => void;
  updateExpense: (id: string, data: Omit<Expense, 'id' | 'createdAt'>) => void;
  deleteExpense: (id: string) => void;
  totalSpending: number;
  monthlySpending: number;
  categoryTotals: CategoryTotal[];
  monthlyTotals: MonthlyTotal[];
  activeTab: 'dashboard' | 'expenses';
}

export default function Dashboard({
  expenses,
  allExpenses,
  filters,
  setFilters,
  addExpense,
  updateExpense,
  deleteExpense,
  totalSpending,
  monthlySpending,
  categoryTotals,
  monthlyTotals,
  activeTab,
}: DashboardProps) {
  const [showAddModal, setShowAddModal] = useState(false);

  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">
              Overview of your spending
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => exportToCSV(allExpenses)}
              disabled={allExpenses.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Export CSV
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Expense
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <SummaryCards
          totalSpending={totalSpending}
          monthlySpending={monthlySpending}
          categoryTotals={categoryTotals}
          expenseCount={allExpenses.length}
        />

        {/* Charts */}
        <SpendingChart
          categoryTotals={categoryTotals}
          monthlyTotals={monthlyTotals}
        />

        {/* Recent Expenses */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Recent Expenses
          </h2>
          <ExpenseList
            expenses={allExpenses.slice(0, 5)}
            onUpdate={updateExpense}
            onDelete={deleteExpense}
          />
        </div>

        {/* Add Modal */}
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Add New Expense"
        >
          <ExpenseForm
            onSubmit={(data) => {
              addExpense(data);
              setShowAddModal(false);
            }}
            onCancel={() => setShowAddModal(false)}
          />
        </Modal>
      </div>
    );
  }

  // Expenses tab
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-sm text-gray-500 mt-1">
            {expenses.length} expense{expenses.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => exportToCSV(expenses)}
            disabled={expenses.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Export CSV
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add Expense
          </button>
        </div>
      </div>

      {/* Filters */}
      <FilterBar filters={filters} onFilterChange={setFilters} />

      {/* Expense List */}
      <ExpenseList
        expenses={expenses}
        onUpdate={updateExpense}
        onDelete={deleteExpense}
      />

      {/* Add Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Expense"
      >
        <ExpenseForm
          onSubmit={(data) => {
            addExpense(data);
            setShowAddModal(false);
          }}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>
    </div>
  );
}
