/**
 * Stock Table Component
 * ====================
 *
 * A comprehensive table view for displaying stock data with custom signals.
 * Replaces the card-based layout with a more data-dense table format.
 */

'use client';

import React from 'react';
import Link from 'next/link';

import { TrendingUp, TrendingDown, Minus, ExternalLink } from 'lucide-react';

import { WatchedStock } from '@/core/types';

export interface StockTableProps {
  stocks: WatchedStock[];
  className?: string;
}

/**
 * Custom Signal Component
 * Placeholder for custom trading signals
 */
const SignalIndicator: React.FC<{ 
  value: number; 
  signal: 'Algotrin' | 'Chirpex' | 'Doors Resistance' | 'Doors Support';
}> = ({ value }) => {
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
 * Stock Table Component
 * 
 * Displays stocks in a comprehensive table format with:
 * - Ticker name and company info
 * - Current price and day's change
 * - 30-day performance
 * - Custom trading signals
 */
export const StockTable: React.FC<StockTableProps> = ({ 
  stocks, 
  className = '' 
}) => {
  if (stocks.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <div className="text-gray-500 dark:text-gray-400">
          <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-medium mb-2">No stocks in watchlist</h3>
          <p className="text-sm">Add stocks using the panel on the left to see them here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 ${className}`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Ticker
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Current Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Day's Change
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                30-Day Change
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Algotrin
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Chirpex
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Doors Resistance
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Doors Support
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {stocks.map((stock) => {
              const dayChange = stock.change || 0;
              const dayPercentChange = stock.percentChange || 0;
              const isPositive = dayChange >= 0;
              
              // Placeholder for 30-day change (will be replaced with real data)
              const thirtyDayChange = Math.random() * 20 - 10; // Random between -10% and +10%
              const isThirtyDayPositive = thirtyDayChange >= 0;

              // Placeholder signal values (0-1 scale)
              const algotrin = Math.random();
              const chirpex = Math.random();
              const doorsResistance = Math.random();
              const doorsSupport = Math.random();

              return (
                <tr key={stock.symbol} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  {/* Ticker Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium mr-3 ${
                        stock.symbol === 'AAPL' ? 'bg-blue-500' :
                        stock.symbol === 'MSFT' ? 'bg-green-500' :
                        stock.symbol === 'GOOGL' ? 'bg-red-500' :
                        stock.symbol === 'TSLA' ? 'bg-gray-500' :
                        'bg-purple-500'
                      }`}>
                        {stock.symbol.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {stock.symbol}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {stock.name || 'Unknown Company'}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Current Price Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      ${stock.currentPrice?.toFixed(2) || 'N/A'}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {stock.lastUpdated ? new Date(stock.lastUpdated).toLocaleTimeString() : 'N/A'}
                    </div>
                  </td>

                  {/* Day's Change Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {isPositive ? '+' : ''}${dayChange.toFixed(2)}
                    </div>
                    <div className={`text-xs ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {isPositive ? '+' : ''}{dayPercentChange.toFixed(2)}%
                    </div>
                  </td>

                  {/* 30-Day Change Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm font-medium ${isThirtyDayPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {isThirtyDayPositive ? '+' : ''}{thirtyDayChange.toFixed(2)}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      Last 30 days
                    </div>
                  </td>

                  {/* Algotrin Signal Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <SignalIndicator value={algotrin} signal="Algotrin" />
                  </td>

                  {/* Chirpex Signal Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <SignalIndicator value={chirpex} signal="Chirpex" />
                  </td>

                  {/* Doors Resistance Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <SignalIndicator value={doorsResistance} signal="Doors Resistance" />
                  </td>

                  {/* Doors Support Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <SignalIndicator value={doorsSupport} signal="Doors Support" />
                  </td>

                  {/* Actions Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link
                      href={`/stock/${stock.symbol}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                    >
                      <span>Details</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StockTable;
