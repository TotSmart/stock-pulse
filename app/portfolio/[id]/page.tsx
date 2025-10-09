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
 * Individual Portfolio Page
 * 
 * Display specific portfolio holdings and performance.
 */
export default function PortfolioDetailPage() {
  const params = useParams();
  const router = useRouter();
  const portfolioId = params.id as string;
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Mock data - replace with real data from API/store
  const portfolios = [
    { id: '1', name: 'Tech Growth Portfolio' },
    { id: '2', name: 'Diversified Investments' },
    { id: '3', name: 'Dividend Stocks' },
  ];

  const currentPortfolio = portfolios.find(p => p.id === portfolioId) || portfolios[0];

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
      algotrin: 0.85,
      chirpex: 0.72,
      doorsResistance: 0.45,
      doorsSupport: 0.68,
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
      algotrin: 0.62,
      chirpex: 0.78,
      doorsResistance: 0.55,
      doorsSupport: 0.71,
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
      algotrin: 0.91,
      chirpex: 0.65,
      doorsResistance: 0.38,
      doorsSupport: 0.82,
    },
  ];

  const handlePortfolioChange = (newId: string) => {
    setIsDropdownOpen(false);
    router.push(`/portfolio/${newId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header with Portfolio Selector */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            {/* Portfolio Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  {currentPortfolio.name}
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
                    {portfolios.map((portfolio) => (
                      <button
                        key={portfolio.id}
                        onClick={() => handlePortfolioChange(portfolio.id)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 ${
                          portfolio.id === portfolioId
                            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium'
                            : 'text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {portfolio.name}
                      </button>
                    ))}
                    <div className="border-t border-gray-200 dark:border-gray-700 my-1" />
                    <Link
                      href="/portfolio/create"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create New Portfolio</span>
                    </Link>
                  </div>
                </>
              )}
            </div>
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
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                      Symbol
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden md:table-cell">
                      Name
                    </th>
                    <th className="px-4 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                      Qty
                    </th>
                    <th className="px-4 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden lg:table-cell">
                      Avg. Cost
                    </th>
                    <th className="px-4 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider hidden lg:table-cell">
                      Price
                    </th>
                    <th className="px-4 py-4 text-right text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                      Value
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
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {holdings.map((holding) => (
                    <tr
                      key={holding.symbol}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-4 py-5 whitespace-nowrap">
                        <Link
                          href={`/stock/${holding.symbol}`}
                          className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          {holding.symbol}
                        </Link>
                      </td>
                      <td className="px-4 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 hidden md:table-cell">
                        {holding.name}
                      </td>
                      <td className="px-4 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 text-right">
                        {holding.quantity}
                      </td>
                      <td className="px-4 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 text-right hidden lg:table-cell">
                        ${holding.avgCost.toFixed(2)}
                      </td>
                      <td className="px-4 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 text-right hidden lg:table-cell">
                        ${holding.currentPrice.toFixed(2)}
                      </td>
                      <td className="px-4 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 text-right font-medium">
                        ${holding.totalValue.toLocaleString()}
                      </td>
                      <td className="px-4 py-5 whitespace-nowrap text-center hidden xl:table-cell">
                        <SignalIndicator value={holding.algotrin} />
                      </td>
                      <td className="px-4 py-5 whitespace-nowrap text-center hidden xl:table-cell">
                        <SignalIndicator value={holding.chirpex} />
                      </td>
                      <td className="px-4 py-5 whitespace-nowrap text-center hidden 2xl:table-cell">
                        <SignalIndicator value={holding.doorsResistance} />
                      </td>
                      <td className="px-4 py-5 whitespace-nowrap text-center hidden 2xl:table-cell">
                        <SignalIndicator value={holding.doorsSupport} />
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