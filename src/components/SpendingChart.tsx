'use client';

import { CategoryTotal, MonthlyTotal } from '@/types';
import { formatCurrency } from '@/utils/formatters';

interface SpendingChartProps {
  categoryTotals: CategoryTotal[];
  monthlyTotals: MonthlyTotal[];
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: 'bg-orange-500',
  Transportation: 'bg-blue-500',
  Entertainment: 'bg-purple-500',
  Shopping: 'bg-pink-500',
  Bills: 'bg-red-500',
  Other: 'bg-gray-500',
};

const CATEGORY_COLORS_LIGHT: Record<string, string> = {
  Food: 'bg-orange-100 text-orange-700',
  Transportation: 'bg-blue-100 text-blue-700',
  Entertainment: 'bg-purple-100 text-purple-700',
  Shopping: 'bg-pink-100 text-pink-700',
  Bills: 'bg-red-100 text-red-700',
  Other: 'bg-gray-100 text-gray-700',
};

export default function SpendingChart({
  categoryTotals,
  monthlyTotals,
}: SpendingChartProps) {
  const maxMonthly = Math.max(...monthlyTotals.map((m) => m.total), 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Category Breakdown */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">
          Spending by Category
        </h3>
        {categoryTotals.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">
            No expenses yet
          </p>
        ) : (
          <div className="space-y-3">
            {categoryTotals.map((cat) => (
              <div key={cat.category}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-md text-xs font-medium ${CATEGORY_COLORS_LIGHT[cat.category]}`}
                    >
                      {cat.category}
                    </span>
                    <span className="text-xs text-gray-400">
                      {cat.count} item{cat.count !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(cat.total)}
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${CATEGORY_COLORS[cat.category]} transition-all duration-500`}
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">
          Monthly Trend
        </h3>
        {monthlyTotals.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">
            No expenses yet
          </p>
        ) : (
          <div className="flex items-end gap-2 h-48">
            {monthlyTotals.map((month) => {
              const heightPercent = (month.total / maxMonthly) * 100;
              return (
                <div
                  key={month.month}
                  className="flex-1 flex flex-col items-center justify-end gap-1"
                >
                  <span className="text-xs font-medium text-gray-700">
                    {formatCurrency(month.total)}
                  </span>
                  <div
                    className="w-full bg-indigo-500 rounded-t-lg transition-all duration-500 min-h-[4px]"
                    style={{ height: `${Math.max(heightPercent, 2)}%` }}
                  />
                  <span className="text-xs text-gray-500 mt-1">
                    {month.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
