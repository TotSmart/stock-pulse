'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { AppHeader } from '@/shared/components';

/**
 * Add Transaction Page
 * 
 * Add a new stock purchase transaction to portfolio.
 */
export default function AddTransactionPage() {
  const router = useRouter();
  const [stock, setStock] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [shares, setShares] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement add transaction logic
    console.log('Add transaction:', {
      stock,
      purchasePrice,
      shares,
      purchaseDate,
    });
    router.push('/portfolio');
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Add Purchase Information
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Add a new stock purchase to your portfolio.
          </p>
        </div>

        {/* Add Transaction Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Stock Symbol Field */}
            <div>
              <label
                htmlFor="stock"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Stock Symbol
              </label>
              <input
                id="stock"
                type="text"
                value={stock}
                onChange={(e) => setStock(e.target.value.toUpperCase())}
                className="block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g. AAPL"
                required
              />
            </div>

            {/* Purchase Price Field */}
            <div>
              <label
                htmlFor="purchase-price"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Purchase Price
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <span className="text-gray-500 dark:text-gray-400">$</span>
                </div>
                <input
                  id="purchase-price"
                  type="number"
                  step="0.01"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(e.target.value)}
                  className="block w-full pl-7 pr-3 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>

            {/* Number of Shares Field */}
            <div>
              <label
                htmlFor="shares"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Number of Shares
              </label>
              <input
                id="shares"
                type="number"
                step="1"
                min="1"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
                className="block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
                required
              />
            </div>

            {/* Purchase Date Field */}
            <div>
              <label
                htmlFor="purchase-date"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Purchase Date
              </label>
              <input
                id="purchase-date"
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                className="block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-4 pt-4">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-sm"
              >
                Add to Portfolio
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
