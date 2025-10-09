'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

import { AppHeader } from '@/shared/components';

/**
 * Add Stock Page
 * 
 * Search and add stocks to portfolio or watchlist.
 */
export default function AddStockPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedList, setSelectedList] = useState('portfolio');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement add stock logic
    console.log('Add stock:', { searchQuery, selectedList });
    router.push('/portfolio');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Add Stock
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Search for a stock and add it to your portfolio or watchlist.
          </p>
        </div>

        {/* Add Stock Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Search Field */}
            <div>
              <label htmlFor="ticker-search" className="sr-only">
                Search for a ticker
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="ticker-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Search for a ticker (e.g., AAPL)"
                  required
                />
              </div>
            </div>

            {/* Portfolio/Watchlist Selection */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
                Select Portfolio or Watchlist
              </h3>
              <fieldset>
                <legend className="sr-only">Portfolio or Watchlist selection</legend>
                <div className="space-y-3">
                  {/* My Portfolio Option */}
                  <label className="relative flex cursor-pointer items-center rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-4 shadow-sm transition-all hover:bg-gray-50 dark:hover:bg-gray-600 has-[:checked]:border-blue-500 has-[:checked]:ring-2 has-[:checked]:ring-blue-500">
                    <input
                      type="radio"
                      name="watchlist"
                      value="portfolio"
                      checked={selectedList === 'portfolio'}
                      onChange={(e) => setSelectedList(e.target.value)}
                      className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-3 flex flex-col">
                      <span className="block text-sm font-medium text-gray-900 dark:text-white">
                        My Portfolio
                      </span>
                    </span>
                  </label>

                  {/* Tech Stocks Watchlist Option */}
                  <label className="relative flex cursor-pointer items-center rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-4 shadow-sm transition-all hover:bg-gray-50 dark:hover:bg-gray-600 has-[:checked]:border-blue-500 has-[:checked]:ring-2 has-[:checked]:ring-blue-500">
                    <input
                      type="radio"
                      name="watchlist"
                      value="tech"
                      checked={selectedList === 'tech'}
                      onChange={(e) => setSelectedList(e.target.value)}
                      className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-3 flex flex-col">
                      <span className="block text-sm font-medium text-gray-900 dark:text-white">
                        Tech Stocks Watchlist
                      </span>
                    </span>
                  </label>

                  {/* Energy Stocks Watchlist Option */}
                  <label className="relative flex cursor-pointer items-center rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-4 shadow-sm transition-all hover:bg-gray-50 dark:hover:bg-gray-600 has-[:checked]:border-blue-500 has-[:checked]:ring-2 has-[:checked]:ring-blue-500">
                    <input
                      type="radio"
                      name="watchlist"
                      value="energy"
                      checked={selectedList === 'energy'}
                      onChange={(e) => setSelectedList(e.target.value)}
                      className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-3 flex flex-col">
                      <span className="block text-sm font-medium text-gray-900 dark:text-white">
                        Energy Stocks Watchlist
                      </span>
                    </span>
                  </label>
                </div>
              </fieldset>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors font-semibold text-sm shadow-sm"
              >
                Add Stock
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
