/**
 * Stock Detail Page
 * ================
 * 
 * Individual stock detail page showing comprehensive information
 * for a specific stock symbol with 4 main sections:
 * 1. Top tiles with key metrics
 * 2. Algotrin, Chirpex, Doors subsections
 * 3. Chart placeholder
 * 4. Secret Sauce commentary
 */

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

import { 
  ArrowLeft, 
  TrendingUp, 
  RefreshCw,
  Share2,
  DollarSign,
  BarChart3,
  Target,
  Brain,
  Activity,
  Plus
} from 'lucide-react';

import { WatchedStock } from '@/core/types';
import { stockService, useStockStore } from '@/features/stocks';
import { AdvancedStockChart, AppHeader } from '@/shared/components';

export default function StockDetailPage() {
  const params = useParams();
  const symbol = params.symbol as string;
  
  const { watchedStocks, updateStockPrice } = useStockStore();
  const [stock, setStock] = useState<WatchedStock | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'Algotrin' | 'Chirpex' | 'Doors'>('Algotrin');

  // Fetch stock data for any symbol
  useEffect(() => {
    const fetchStockData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Check if stock is already in watchlist
        const foundStock = watchedStocks.find(s => s.symbol === symbol);
        
        if (foundStock) {
          // Use existing stock data
          setStock(foundStock);
        } else {
          // Fetch fresh data for any stock symbol
          const quoteData = await stockService.fetchStockQuote(symbol);
          
          if (quoteData && quoteData.current) {
            // Create a temporary stock object
            const tempStock: WatchedStock = {
              symbol: symbol.toUpperCase(),
              name: symbol, // Will show symbol as name until we get company name
              alertPrice: 0,
              currentPrice: quoteData.current,
              change: quoteData.change,
              percentChange: quoteData.percentChange,
              high: quoteData.high,
              low: quoteData.low,
              open: quoteData.open,
              previousClose: quoteData.previousClose,
              lastUpdated: Date.now(),
            };
            setStock(tempStock);
          } else {
            setError('Unable to fetch stock data');
          }
        }
      } catch (error) {
        console.error('Failed to load stock data:', error);
        setError('Failed to load stock data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchStockData();
  }, [symbol, watchedStocks]);

  // Refresh stock data
  const handleRefresh = async () => {
    if (!stock) return;
    
    try {
      setLoading(true);
      const quoteData = await stockService.fetchStockQuote(symbol);
      
      if (quoteData && quoteData.current) {
        updateStockPrice(symbol, {
          symbol: symbol,
          current: quoteData.current,
          change: quoteData.change,
          percentChange: quoteData.percentChange,
          high: quoteData.high,
          low: quoteData.low,
          open: quoteData.open,
          previousClose: quoteData.previousClose,
          timestamp: Date.now()
        });
        
        // Update local state
        setStock(prev => prev ? {
          ...prev,
          currentPrice: quoteData.current,
          change: quoteData.change,
          percentChange: quoteData.percentChange,
          high: quoteData.high,
          low: quoteData.low,
          open: quoteData.open,
          previousClose: quoteData.previousClose,
          lastUpdated: Date.now()
        } : null);
      }
    } catch (error) {
      console.error('Failed to refresh stock data:', error);
      setError('Failed to refresh stock data');
    } finally {
      setLoading(false);
    }
  };

  // Share stock
  const handleShare = () => {
    const shareData = {
      title: `${stock?.name} (${symbol})`,
      text: `Check out ${symbol} on AlgoChirp`,
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <AppHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/4 mb-6"></div>
            <div className="h-64 bg-gray-300 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !stock) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <AppHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-12 border border-gray-200 dark:border-gray-700">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Unable to Load Stock
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {error || 'The requested stock data could not be loaded. Please try again.'}
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isPositive = (stock.change || 0) >= 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <AppHeader />
      
      {/* Stock Title Bar */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Back</span>
              </Link>
              
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold ${
                  stock.symbol === 'AAPL' ? 'bg-blue-500' :
                  stock.symbol === 'MSFT' ? 'bg-green-500' :
                  stock.symbol === 'GOOGL' ? 'bg-red-500' :
                  stock.symbol === 'TSLA' ? 'bg-gray-500' :
                  'bg-purple-500'
                }`}>
                  {stock.symbol.charAt(0)}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stock.symbol}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {stock.name}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              
              <button 
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Section 1: Top Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Current Price Tile */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Current Price</h3>
              <DollarSign className="w-5 h-5 text-blue-500 dark:text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              ${stock.currentPrice?.toFixed(2) || 'N/A'}
            </div>
            <div className="text-xs text-gray-500">Real-time</div>
          </div>

          {/* Change Tile */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Today's Change</h3>
              <BarChart3 className="w-5 h-5 text-blue-500 dark:text-blue-400" />
            </div>
            <div className={`text-2xl font-bold mb-1 ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {isPositive ? '+' : ''}${stock.change?.toFixed(2) || '0.00'}
            </div>
            <div className={`text-xs ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {isPositive ? '+' : ''}{stock.percentChange?.toFixed(2) || '0.00'}%
            </div>
          </div>

          {/* Volume Tile */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-400">Volume</h3>
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">
              {stock.currentPrice ? Math.floor(Math.random() * 10000000).toLocaleString() : 'N/A'}
            </div>
            <div className="text-xs text-gray-500">vs last period</div>
          </div>

          {/* Win Rate Tile */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-400">Win Rate</h3>
              <Target className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">
              {Math.floor(Math.random() * 30 + 60).toFixed(1)}%
            </div>
            <div className="text-xs text-gray-500">vs last period</div>
          </div>
        </div>

        {/* Section 2: Algotrin, Chirpex, Doors */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          {/* Tab Navigation */}
          <div className="flex border-b border-gray-700">
            {(['Algotrin', 'Chirpex', 'Doors'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-white bg-white border-b-2 border-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'Algotrin' && (
              <div>
                {/* Algotrin Banner */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 mb-6">
                  <div className="flex items-center gap-4">
                    <Brain className="w-8 h-8 text-white" />
                    <div>
                      <h2 className="text-2xl font-bold text-white">Algotrin</h2>
                      <p className="text-blue-100">Advanced algorithmic trading signals and market analysis</p>
                    </div>
                  </div>
                </div>

                {/* Algotrin Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Active Signals</div>
                    <div className="text-xl font-bold text-white">12</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Success Rate</div>
                    <div className="text-xl font-bold text-white">78%</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Avg Return</div>
                    <div className="text-xl font-bold text-white">15.2%</div>
                  </div>
                </div>

                {/* Add Ticker Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-700 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-2">Add Ticker</h3>
                    <p className="text-gray-400 text-sm mb-4">Track a new stock symbol in Algotrin</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter ticker (e.g., AAPL)"
                        className="flex-1 px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-2">Your Tickers</h3>
                    <p className="text-gray-400 text-sm mb-4">Stocks you're tracking in Algotrin</p>
                    <div className="text-gray-500 text-sm">
                      No tickers added yet. Add your first ticker above!
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Chirpex' && (
              <div>
                {/* Chirpex Banner */}
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-6 mb-6">
                  <div className="flex items-center gap-4">
                    <Activity className="w-8 h-8 text-white" />
                    <div>
                      <h2 className="text-2xl font-bold text-white">Chirpex</h2>
                      <p className="text-purple-100">Social sentiment analysis and market chatter insights</p>
                    </div>
                  </div>
                </div>

                {/* Chirpex Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Trending Stocks</div>
                    <div className="text-xl font-bold text-white">8</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Sentiment Score</div>
                    <div className="text-xl font-bold text-white">72</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Social Volume</div>
                    <div className="text-xl font-bold text-white">1.2M</div>
                  </div>
                </div>

                {/* Add Ticker Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-700 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-2">Add Ticker</h3>
                    <p className="text-gray-400 text-sm mb-4">Track a new stock symbol in Chirpex</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter ticker (e.g., AAPL)"
                        className="flex-1 px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-2">Your Tickers</h3>
                    <p className="text-gray-400 text-sm mb-4">Stocks you're tracking in Chirpex</p>
                    <div className="text-gray-500 text-sm">
                      No tickers added yet. Add your first ticker above!
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Doors' && (
              <div>
                {/* Doors Banner */}
                <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-6 mb-6">
                  <div className="flex items-center gap-4">
                    <Target className="w-8 h-8 text-white" />
                    <div>
                      <h2 className="text-2xl font-bold text-white">Doors</h2>
                      <p className="text-orange-100">Market opportunities and entry/exit point analysis</p>
                    </div>
                  </div>
                </div>

                {/* Doors Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Open Doors</div>
                    <div className="text-xl font-bold text-white">15</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Hit Rate</div>
                    <div className="text-xl font-bold text-white">65%</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Avg Gain</div>
                    <div className="text-xl font-bold text-white">12.8%</div>
                  </div>
                </div>

                {/* Add Ticker Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-700 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-2">Add Ticker</h3>
                    <p className="text-gray-400 text-sm mb-4">Track a new stock symbol in Doors</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter ticker (e.g., AAPL)"
                        className="flex-1 px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-2">Your Tickers</h3>
                    <p className="text-gray-400 text-sm mb-4">Stocks you're tracking in Doors</p>
                    <div className="text-gray-500 text-sm">
                      No tickers added yet. Add your first ticker above!
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Section 3: Trading View Chart */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">Price Chart</h2>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Interactive Chart with Indicators</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          <div className="bg-gray-900 rounded-lg overflow-hidden relative">
            <AdvancedStockChart
              symbol={symbol}
              height={600}
              theme="dark"
              className="w-full"
            />
          </div>
        </div>

        {/* Section 4: Secret Sauce */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Secret Sauce</h2>
          <div className="bg-gray-700 rounded-lg p-6">
            <div className="text-center">
              <Brain className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">English Commentary</p>
              <p className="text-gray-500 text-sm">Detailed analysis and insights for {stock.symbol} coming soon</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
