'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Expense,
  ExpenseFilters,
  Category,
  CategoryTotal,
  MonthlyTotal,
} from '@/types';
import { loadExpenses, saveExpenses } from '@/utils/storage';
import { generateId, formatMonthYear } from '@/utils/formatters';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filters, setFilters] = useState<ExpenseFilters>({
    search: '',
    category: 'All',
    dateFrom: '',
    dateTo: '',
  });

  useEffect(() => {
    setExpenses(loadExpenses());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      saveExpenses(expenses);
    }
  }, [expenses, loaded]);

  const addExpense = useCallback(
    (data: Omit<Expense, 'id' | 'createdAt'>) => {
      const expense: Expense = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      setExpenses((prev) => [expense, ...prev]);
    },
    []
  );

  const updateExpense = useCallback(
    (id: string, data: Omit<Expense, 'id' | 'createdAt'>) => {
      setExpenses((prev) =>
        prev.map((e) => (e.id === id ? { ...e, ...data } : e))
      );
    },
    []
  );

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((e) => {
        if (
          filters.search &&
          !e.description.toLowerCase().includes(filters.search.toLowerCase())
        ) {
          return false;
        }
        if (filters.category !== 'All' && e.category !== filters.category) {
          return false;
        }
        if (filters.dateFrom && e.date < filters.dateFrom) {
          return false;
        }
        if (filters.dateTo && e.date > filters.dateTo) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [expenses, filters]);

  const totalSpending = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  const monthlySpending = useMemo(() => {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    return expenses
      .filter((e) => e.date.startsWith(currentMonth))
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const categoryTotals = useMemo((): CategoryTotal[] => {
    const totals: Record<string, { total: number; count: number }> = {};
    expenses.forEach((e) => {
      if (!totals[e.category]) {
        totals[e.category] = { total: 0, count: 0 };
      }
      totals[e.category].total += e.amount;
      totals[e.category].count += 1;
    });

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    return Object.entries(totals)
      .map(([category, data]) => ({
        category: category as Category,
        total: data.total,
        count: data.count,
        percentage: total > 0 ? (data.total / total) * 100 : 0,
      }))
      .sort((a, b) => b.total - a.total);
  }, [expenses]);

  const monthlyTotals = useMemo((): MonthlyTotal[] => {
    const totals: Record<string, number> = {};
    expenses.forEach((e) => {
      const month = e.date.substring(0, 7);
      totals[month] = (totals[month] || 0) + e.amount;
    });

    return Object.entries(totals)
      .map(([month, total]) => ({
        month,
        label: formatMonthYear(month),
        total,
      }))
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-6);
  }, [expenses]);

  return {
    expenses: filteredExpenses,
    allExpenses: expenses,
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
  };
}
