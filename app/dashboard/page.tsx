'use client';

import Link from 'next/link';
import { TrendingUp, TrendingDown, Plus, Briefcase, Eye } from 'lucide-react';

import { AppHeader } from '@/shared/components';

/**
 * Dashboard Page
 * 
 * Main dashboard showing all user's portfolios and watchlists.
 */
export default function DashboardPage() {
  // Mock data - replace with real data from API/store
  const portfolios = [
    {
      id: '1',
      name: 'Tech Growth Portfolio',
      currentValue: 125450.23,
      totalReturn: 15.2,
      stockCount: 5,
    },
    {
      id: '2',
      name: 'Diversified Investments',
      currentValue: 87920.5,
      totalReturn: 8.5,
      stockCount: 8,
    },
    {
      id: '3',
      name: 'Dividend Stocks',
      currentValue: 52300.0,
      totalReturn: 12.3,
      stockCount: 6,
    },
  ];

  const watchlists = [
    {
      id: '1',
      name: 'Emerging Markets',
      description: 'High-growth potential stocks',
      averageChange: 3.1,
      stockCount: 12,
    },
    {
      id: '2',
      name: 'Renewable Energy',
      description: 'Sustainable investment opportunities',
      averageChange: 5.8,
      stockCount: 8,
    },
    {
      id: '3',
      name: 'Tech Stocks',
      description: 'Leading technology companies',
      averageChange: 2.4,
      stockCount: 15,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Welcome back! Here's an overview of your portfolios and watchlists.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Portfolios Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Briefcase className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  My Portfolios
                </h2>
              </div>
              <Link
                href="/portfolio/create"
                className="flex items-center space-x-1 px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>New</span>
              </Link>
            </div>

            <div className="space-y-4">
              {portfolios.map((portfolio) => (
                <Link
                  key={portfolio.id}
                  href={`/portfolio/${portfolio.id}`}
                  className="block rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm transition-all hover:shadow-md hover:border-blue-400 dark:hover:border-blue-600"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {portfolio.name}
                      </h3>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Current Value:{' '}
                          <span className="font-semibold text-gray-900 dark:text-white">
                            ${portfolio.currentValue.toLocaleString()}
                          </span>
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {portfolio.stockCount} stocks
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center space-x-1">
                        {portfolio.totalReturn >= 0 ? (
                          <TrendingUp className="w-5 h-5 text-green-500" />
                        ) : (
                          <TrendingDown className="w-5 h-5 text-red-500" />
                        )}
                        <span
                          className={`text-lg font-bold ${
                            portfolio.totalReturn >= 0
                              ? 'text-green-500'
                              : 'text-red-500'
                          }`}
                        >
                          {portfolio.totalReturn >= 0 ? '+' : ''}
                          {portfolio.totalReturn}%
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Total Return
                      </span>
                    </div>
                  </div>
                </Link>
              ))}

              {portfolios.length === 0 && (
                <div className="rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 p-12 text-center">
                  <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    No portfolios yet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Create your first portfolio to start tracking investments.
                  </p>
                  <Link
                    href="/portfolio/create"
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Portfolio</span>
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* Watchlists Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Eye className="w-6 h-6 text-green-600 dark:text-green-400" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  My Watchlists
                </h2>
              </div>
              <Link
                href="/portfolio/add-stock"
                className="flex items-center space-x-1 px-3 py-1.5 text-sm font-medium text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>New</span>
              </Link>
            </div>

            <div className="space-y-4">
              {watchlists.map((watchlist) => (
                <Link
                  key={watchlist.id}
                  href={`/watchlist/${watchlist.id}`}
                  className="block rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm transition-all hover:shadow-md hover:border-green-400 dark:hover:border-green-600"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {watchlist.name}
                      </h3>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {watchlist.description}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {watchlist.stockCount} stocks
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center space-x-1">
                        {watchlist.averageChange >= 0 ? (
                          <TrendingUp className="w-5 h-5 text-green-500" />
                        ) : (
                          <TrendingDown className="w-5 h-5 text-red-500" />
                        )}
                        <span
                          className={`text-lg font-bold ${
                            watchlist.averageChange >= 0
                              ? 'text-green-500'
                              : 'text-red-500'
                          }`}
                        >
                          {watchlist.averageChange >= 0 ? '+' : ''}
                          {watchlist.averageChange}%
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Avg. Change
                      </span>
                    </div>
                  </div>
                </Link>
              ))}

              {watchlists.length === 0 && (
                <div className="rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 p-12 text-center">
                  <Eye className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    No watchlists yet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Create a watchlist to track stocks you're interested in.
                  </p>
                  <Link
                    href="/portfolio/add-stock"
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Watchlist</span>
                  </Link>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}