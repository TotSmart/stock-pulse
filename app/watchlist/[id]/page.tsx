'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Plus, ChevronDown, TrendingUp, TrendingDown, Minus } from 'lucide-react';

import { AppHeader } from '@/shared/components';

/**
 * Signal Indicator Component
 * Shows custom trading signals with color-coded badges
 */
const SignalIndicator: React.FC<{ value: number }> = ({ value }) => {
  const getSignalColor = (value: number) => {
    if (value > 0.7) return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
    if (value > 0.3) return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20';
    return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
  };

  const getSignalIcon = (value: number) => {
    if (value > 0.5) return <TrendingUp className="w-3 h-3" />;
    if (value < 0.5) return <TrendingDown className="w-3 h-3" />;
    return <Minus className="w-3 h-3" />;
  };

  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getSignalColor(value)}`}>
      {getSignalIcon(value)}
      <span>{Math.round(value * 100)}%</span>
    </div>
  );
};

/**
 * Individual Watchlist Page
 * 
 * Display specific watchlist stocks with real-time data.
 */
export default function WatchlistDetailPage() {
  const params = useParams();
  const router = useRouter();
  const watchlistId = params.id as string;
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Mock data - replace with real data from API/store
  const watchlists = [
    { id: '1', name: 'Emerging Markets' },
    { id: '2', name: 'Renewable Energy' },
    { id: '3', name: 'Tech Stocks' },
  ];

  const currentWatchlist = watchlists.find(w => w.id === watchlistId) || watchlists[0];

  const stocks = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 150.25,
      change: 2.5,
      changePercent: 1.69,
      volume: 1234567,
      algotrin: 0.75,
      chirpex: 0.82,
      doorsResistance: 0.58,
      doorsSupport: 0.69,
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: 75.5,
      change: -1.0,
      changePercent: -1.31,
      volume: 876543,
      algotrin: 0.45,
      chirpex: 0.67,
      doorsResistance: 0.72,
      doorsSupport: 0.51,
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corporation',
      price: 200.75,
      change: 5.0,
      changePercent: 2.55,
      volume: 543210,
      algotrin: 0.88,
      chirpex: 0.71,
      doorsResistance: 0.42,
      doorsSupport: 0.79,
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      price: 250.0,
      change: 0.75,
      changePercent: 0.3,
      volume: 234567,
      algotrin: 0.91,
      chirpex: 0.58,
      doorsResistance: 0.35,
      doorsSupport: 0.84,
    },
    {
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      price: 120.0,
      change: -1.25,
      changePercent: -1.03,
      volume: 987654,
      algotrin: 0.52,
      chirpex: 0.79,
      doorsResistance: 0.61,
      doorsSupport: 0.48,
    },
  ];

  const handleWatchlistChange = (newId: string) => {
    setIsDropdownOpen(false);
    router.push(`/watchlist/${newId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header with Watchlist Selector */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            {/* Watchlist Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  {currentWatchlist.name}
                </span>
                <ChevronDown className="w-5 h-5 text-gray-500" />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsDropdownOpen(false)}
                  />
                  <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-20">
                    {watchlists.map((watchlist) => (
                      <button
                        key={watchlist.id}
                        onClick={() => handleWatchlistChange(watchlist.id)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 ${
                          watchlist.id === watchlistId
                            ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 font-medium'
                            : 'text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {watchlist.name}
                      </button>
                    ))}
                    <div className="border-t border-gray-200 dark:border-gray-700 my-1" />
                    <Link
                      href="/portfolio/add-stock"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-green-600 dark:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create New Watchlist</span>
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>

          <Link
            href="/portfolio/add-stock"
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Stock</span>
          </Link>
        </div>

        {/* Stock Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-green-50 dark:bg-green-900/20">
                <tr>
                  <th className="px-4 py-4 text-left text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-4 py-4 text-left text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden sm:table-cell">
                    Name
                  </th>
                  <th className="px-4 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-4 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden md:table-cell">
                    Change
                  </th>
                  <th className="px-4 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden lg:table-cell">
                    Volume
                  </th>
                  <th className="px-4 py-4 text-center text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden xl:table-cell">
                    Algotrin
                  </th>
                  <th className="px-4 py-4 text-center text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden xl:table-cell">
                    Chirpex
                  </th>
                  <th className="px-4 py-4 text-center text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden 2xl:table-cell">
                    Doors Resistance
                  </th>
                  <th className="px-4 py-4 text-center text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden 2xl:table-cell">
                    Doors Support
                  </th>
                  <th className="px-4 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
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
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-base font-bold text-gray-900 dark:text-white">
                        {stock.symbol}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 sm:hidden">
                        {stock.name}
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300 hidden sm:table-cell">
                      {stock.name}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-right font-medium text-gray-900 dark:text-white">
                      ${stock.price.toFixed(2)}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-right hidden md:table-cell">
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
                    <td className="px-4 py-4 whitespace-nowrap text-right text-gray-700 dark:text-gray-300 hidden lg:table-cell">
                      {stock.volume.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-center hidden xl:table-cell">
                      <SignalIndicator value={stock.algotrin} />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-center hidden xl:table-cell">
                      <SignalIndicator value={stock.chirpex} />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-center hidden 2xl:table-cell">
                      <SignalIndicator value={stock.doorsResistance} />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-center hidden 2xl:table-cell">
                      <SignalIndicator value={stock.doorsSupport} />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-right">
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
              No stocks in this watchlist
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start tracking stocks by adding them to this watchlist.
            </p>
            <Link
              href="/portfolio/add-stock"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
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