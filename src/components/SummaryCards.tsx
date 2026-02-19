'use client';

import { CategoryTotal } from '@/types';
import { formatCurrency } from '@/utils/formatters';

interface SummaryCardsProps {
  totalSpending: number;
  monthlySpending: number;
  categoryTotals: CategoryTotal[];
  expenseCount: number;
}

export default function SummaryCards({
  totalSpending,
  monthlySpending,
  categoryTotals,
  expenseCount,
}: SummaryCardsProps) {
  const topCategory = categoryTotals[0];
  const avgExpense = expenseCount > 0 ? totalSpending / expenseCount : 0;

  const cards = [
    {
      title: 'Total Spending',
      value: formatCurrency(totalSpending),
      subtitle: `${expenseCount} expense${expenseCount !== 1 ? 's' : ''}`,
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      color: 'indigo',
    },
    {
      title: 'This Month',
      value: formatCurrency(monthlySpending),
      subtitle: 'Current month total',
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      color: 'emerald',
    },
    {
      title: 'Average Expense',
      value: formatCurrency(avgExpense),
      subtitle: 'Per transaction',
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      color: 'amber',
    },
    {
      title: 'Top Category',
      value: topCategory ? topCategory.category : '—',
      subtitle: topCategory
        ? `${formatCurrency(topCategory.total)} (${topCategory.percentage.toFixed(0)}%)`
        : 'No data yet',
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
          />
        </svg>
      ),
      color: 'rose',
    },
  ];

  const colorMap: Record<string, { bg: string; icon: string; text: string }> = {
    indigo: {
      bg: 'bg-indigo-50',
      icon: 'text-indigo-600',
      text: 'text-indigo-600',
    },
    emerald: {
      bg: 'bg-emerald-50',
      icon: 'text-emerald-600',
      text: 'text-emerald-600',
    },
    amber: {
      bg: 'bg-amber-50',
      icon: 'text-amber-600',
      text: 'text-amber-600',
    },
    rose: {
      bg: 'bg-rose-50',
      icon: 'text-rose-600',
      text: 'text-rose-600',
    },
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const colors = colorMap[card.color];
        return (
          <div
            key={card.title}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-500">
                {card.title}
              </span>
              <div className={`p-2 rounded-lg ${colors.bg}`}>
                <span className={colors.icon}>{card.icon}</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{card.value}</div>
            <p className="text-sm text-gray-500 mt-1">{card.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
}
