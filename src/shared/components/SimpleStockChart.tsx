/**
 * Simple Stock Chart Component
 * ============================
 * 
 * A lightweight, reliable chart component that doesn't depend on external scripts.
 * Uses a simple SVG-based chart with mock data for demonstration.
 */

'use client';

import React, { useState, useEffect } from 'react';

export interface SimpleStockChartProps {
  symbol: string;
  height?: number;
  width?: string | number;
  theme?: 'light' | 'dark';
  className?: string;
}

interface PricePoint {
  time: string;
  price: number;
  volume: number;
}

export const SimpleStockChart: React.FC<SimpleStockChartProps> = ({
  symbol,
  height = 400,
  theme = 'dark',
  className = ''
}) => {
  const [priceData, setPriceData] = useState<PricePoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPrice, setCurrentPrice] = useState<number>(0);
  const [change, setChange] = useState<number>(0);
  const [changePercent, setChangePercent] = useState<number>(0);

  // Generate mock price data
  useEffect(() => {
    const generateMockData = () => {
      const basePrice = 100 + Math.random() * 200; // Random base price between 100-300
      const data: PricePoint[] = [];
      const now = new Date();
      
      // Generate 30 days of data
      for (let i = 29; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        
        // Add some randomness to price movement
        const randomChange = (Math.random() - 0.5) * 10; // -5 to +5 change
        const price = basePrice + randomChange + (Math.random() - 0.5) * 20;
        const volume = Math.floor(Math.random() * 10000000) + 1000000;
        
        data.push({
          time: date.toISOString().split('T')[0],
          price: Math.max(price, 1), // Ensure price is never negative
          volume
        });
      }
      
      return data;
    };

    const mockData = generateMockData();
    setPriceData(mockData);
    
    // Set current price and change
    const latest = mockData[mockData.length - 1];
    const previous = mockData[mockData.length - 2];
    const priceChange = latest.price - previous.price;
    const percentChange = (priceChange / previous.price) * 100;
    
    setCurrentPrice(latest.price);
    setChange(priceChange);
    setChangePercent(percentChange);
    
    setIsLoading(false);
  }, [symbol]);

  if (isLoading) {
    return (
      <div 
        className={`simple-chart-container ${className}`}
        style={{ width: '100%', height: `${height}px` }}
      >
        <div className="flex items-center justify-center h-full bg-gray-800 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-2"></div>
            <p className="text-gray-400 text-sm">Loading chart...</p>
          </div>
        </div>
      </div>
    );
  }

  // Calculate chart dimensions and scaling
  const chartWidth = 800;
  const chartHeight = height - 100;
  const padding = 40;
  
  const prices = priceData.map(d => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice;
  
  const xScale = (chartWidth - 2 * padding) / (priceData.length - 1);
  const yScale = (chartHeight - 2 * padding) / priceRange;

  // Generate SVG path for price line
  const pathData = priceData
    .map((point, index) => {
      const x = padding + index * xScale;
      const y = padding + (maxPrice - point.price) * yScale;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  // Generate area path (for fill)
  const areaData = `${pathData} L ${padding + (priceData.length - 1) * xScale} ${padding + chartHeight} L ${padding} ${padding + chartHeight} Z`;

  const isPositive = change >= 0;
  const changeColor = isPositive ? '#10b981' : '#ef4444'; // green-500 : red-500

  return (
    <div 
      className={`simple-chart-container ${className}`}
      style={{ width: '100%', height: `${height}px` }}
    >
      <div className="bg-gray-800 rounded-lg p-4 h-full">
        {/* Chart Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{symbol}</h3>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-white font-medium">${currentPrice.toFixed(2)}</span>
              <span className={`font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? '+' : ''}${change.toFixed(2)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-400">
            Daily Chart
          </div>
        </div>

        {/* SVG Chart */}
        <div className="flex-1">
          <svg
            width="100%"
            height={chartHeight}
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full"
          >
            {/* Grid lines */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke={theme === 'dark' ? '#374151' : '#e5e7eb'}
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Price area fill */}
            <path
              d={areaData}
              fill={`url(#gradient-${symbol})`}
              opacity="0.3"
            />

            {/* Price line */}
            <path
              d={pathData}
              fill="none"
              stroke={changeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {priceData.map((point, index) => {
              if (index % 5 !== 0) return null; // Show every 5th point
              const x = padding + index * xScale;
              const y = padding + (maxPrice - point.price) * yScale;
              return (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={changeColor}
                  className="hover:r-4 transition-all"
                />
              );
            })}

            {/* Gradient definition */}
            <defs>
              <linearGradient id={`gradient-${symbol}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={changeColor} stopOpacity="0.8" />
                <stop offset="100%" stopColor={changeColor} stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Y-axis labels */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const price = minPrice + priceRange * (1 - ratio);
              const y = padding + ratio * (chartHeight - 2 * padding);
              return (
                <g key={ratio}>
                  <line
                    x1={padding - 5}
                    y1={y}
                    x2={padding}
                    y2={y}
                    stroke={theme === 'dark' ? '#6b7280' : '#9ca3af'}
                    strokeWidth="1"
                  />
                  <text
                    x={padding - 10}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill={theme === 'dark' ? '#9ca3af' : '#6b7280'}
                  >
                    ${price.toFixed(0)}
                  </text>
                </g>
              );
            })}

            {/* X-axis labels */}
            {priceData.map((point, index) => {
              if (index % 7 !== 0) return null; // Show every 7th date
              const x = padding + index * xScale;
              const date = new Date(point.time);
              const month = date.getMonth() + 1;
              const day = date.getDate();
              return (
                <g key={index}>
                  <line
                    x1={x}
                    y1={chartHeight - padding}
                    x2={x}
                    y2={chartHeight - padding + 5}
                    stroke={theme === 'dark' ? '#6b7280' : '#9ca3af'}
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={chartHeight - padding + 15}
                    textAnchor="middle"
                    fontSize="10"
                    fill={theme === 'dark' ? '#9ca3af' : '#6b7280'}
                  >
                    {month}/{day}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Chart Footer */}
        <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-4">
            <span>Volume: {priceData[priceData.length - 1]?.volume.toLocaleString()}</span>
            <span>Range: ${minPrice.toFixed(2)} - ${maxPrice.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: changeColor }}></div>
            <span>Price Movement</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleStockChart;
