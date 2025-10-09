'use client';

import Link from 'next/link';
import { Plus } from 'lucide-react';

import { AppHeader } from '@/shared/components';

/**
 * Portfolio Page
 * 
 * Display user's stock portfolio with holdings and performance metrics.
 */
export default function PortfolioPage() {
  // Mock data - replace with real data from API/store
  const portfolioMetrics = {
    totalValue: 125450.0,
    totalReturn: 15450.0,
    dailyChange: 250.75,
    returnPercentage: 14.25,
  };

  const holdings = [
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      quantity: 10,
      avgCost: 800.0,
      currentPrice: 950.0,
      totalValue: 9500.0,
      dailyChange: 50.0,
      totalReturn: 1500.0,
    },
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      quantity: 20,
      avgCost: 150.0,
      currentPrice: 160.0,
      totalValue: 3200.0,
      dailyChange: 20.0,
      totalReturn: 200.0,
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      quantity: 5,
      avgCost: 250.0,
      currentPrice: 270.0,
      totalValue: 1350.0,
      dailyChange: 10.0,
      totalReturn: 100.0,
    },
    {
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      quantity: 2,
      avgCost: 3000.0,
      currentPrice: 3200.0,
      totalValue: 6400.0,
      dailyChange: 100.0,
      totalReturn: 400.0,
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      quantity: 3,
      avgCost: 2000.0,
      currentPrice: 2100.0,
      totalValue: 6300.0,
      dailyChange: 50.0,
      totalReturn: 300.0,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              My Portfolio
            </h1>
            <p className="mt-1 text-gray-600 dark:text-gray-400">
              Track your investments and monitor performance in real-time.
            </p>
          </div>
          <Link
            href="/portfolio/add-transaction"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Transaction</span>
            <span className="sm:hidden">Add</span>
          </Link>
        </div>

        {/* Portfolio Overview Cards */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Portfolio Overview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Total Value
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                ${portfolioMetrics.totalValue.toLocaleString()}
              </p>
              <p className="text-base font-medium text-green-500 mt-1">
                +{portfolioMetrics.returnPercentage}%
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Total Return
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                +${portfolioMetrics.totalReturn.toLocaleString()}
              </p>
              <p className="text-base font-medium text-green-500 mt-1">
                +0.20% today
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Daily Change
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                +${portfolioMetrics.dailyChange.toLocaleString()}
              </p>
            </div>
          </div>
        </section>

        {/* Holdings Table */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Holdings
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-50 dark:bg-blue-900/20">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                      Symbol
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden md:table-cell">
                      Name
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                      Quantity
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden lg:table-cell">
                      Avg. Cost
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden lg:table-cell">
                      Current Price
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                      Total Value
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden xl:table-cell">
                      Daily Change
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden sm:table-cell">
                      Total Return
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {holdings.map((holding) => (
                    <tr
                      key={holding.symbol}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-6 py-5 whitespace-nowrap">
                        <Link
                          href={`/stock/${holding.symbol}`}
                          className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          {holding.symbol}
                        </Link>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 hidden md:table-cell">
                        {holding.name}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 text-right">
                        {holding.quantity}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 text-right hidden lg:table-cell">
                        ${holding.avgCost.toFixed(2)}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 text-right hidden lg:table-cell">
                        ${holding.currentPrice.toFixed(2)}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 text-right font-medium">
                        ${holding.totalValue.toLocaleString()}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-right hidden xl:table-cell">
                        <span className="text-green-500 font-medium">
                          +${holding.dailyChange.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-right hidden sm:table-cell">
                        <span className="text-green-500 font-medium">
                          +${holding.totalReturn.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
