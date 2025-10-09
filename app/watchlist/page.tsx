'use client';

import Link from 'next/link';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';

import { AppHeader } from '@/shared/components';

/**
 * Watchlist Page
 * 
 * Display user's stock watchlist with real-time data.
 */
export default function WatchlistPage() {
  // Mock data - replace with real data from API/store
  const stocks = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 150.25,
      change: 2.5,
      changePercent: 1.69,
      volume: 1234567,
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: 75.5,
      change: -1.0,
      changePercent: -1.31,
      volume: 876543,
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corporation',
      price: 200.75,
      change: 5.0,
      changePercent: 2.55,
      volume: 543210,
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      price: 250.0,
      change: 0.75,
      changePercent: 0.3,
      volume: 234567,
    },
    {
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      price: 120.0,
      change: -1.25,
      changePercent: -1.03,
      volume: 987654,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            My Watchlist
          </h1>
          <Link
            href="/portfolio/add-stock"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Stock</span>
          </Link>
        </div>

        {/* Stock Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-blue-50 dark:bg-blue-900/20">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden sm:table-cell">
                    Name
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden md:table-cell">
                    Change
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden lg:table-cell">
                    Volume
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {stocks.map((stock) => (
                  <tr
                    key={stock.symbol}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-base font-bold text-gray-900 dark:text-white">
                        {stock.symbol}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 sm:hidden">
                        {stock.name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300 hidden sm:table-cell">
                      {stock.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900 dark:text-white">
                      ${stock.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right hidden md:table-cell">
                      <div className="flex items-center justify-end space-x-1">
                        {stock.change >= 0 ? (
                          <TrendingUp className="w-4 h-4 text-green-500" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-500" />
                        )}
                        <span
                          className={`text-sm font-medium ${
                            stock.change >= 0 ? 'text-green-500' : 'text-red-500'
                          }`}
                        >
                          {stock.change >= 0 ? '+' : ''}${Math.abs(stock.change).toFixed(2)}{' '}
                          ({stock.changePercent >= 0 ? '+' : ''}
                          {stock.changePercent.toFixed(2)}%)
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-gray-700 dark:text-gray-300 hidden lg:table-cell">
                      {stock.volume.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <Link
                        href={`/stock/${stock.symbol}`}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Empty State (hidden when stocks exist) */}
        {stocks.length === 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-12 text-center">
            <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No stocks in your watchlist
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start tracking stocks by adding them to your watchlist.
            </p>
            <Link
              href="/portfolio/add-stock"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="w-5 h-5" />
              <span>Add Your First Stock</span>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
