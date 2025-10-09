/**
 * Advanced Stock Chart Component
 * ==============================
 * 
 * Enhanced chart with period controls, candlestick bars, and trading indicators.
 * Features: 1D, 1W, 1M, 3M, 6M, 1Y periods, candlestick/line toggle, RSI/MACD indicators.
 */

'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Calendar, BarChart3, Activity } from 'lucide-react';

export interface AdvancedStockChartProps {
  symbol: string;
  height?: number;
  theme?: 'light' | 'dark';
  className?: string;
}

interface PriceData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface IndicatorData {
  time: string;
  value: number;
}

type TimePeriod = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y';
type ChartType = 'candlestick' | 'line';
type IndicatorType = 'none' | 'RSI' | 'MACD' | 'SMA';

export const AdvancedStockChart: React.FC<AdvancedStockChartProps> = ({
  symbol,
  height = 500,
  className = ''
}) => {
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('1M');
  const [chartType, setChartType] = useState<ChartType>('candlestick');
  const [indicator, setIndicator] = useState<IndicatorType>('RSI');
  const [priceData, setPriceData] = useState<PriceData[]>([]);
  const [indicatorData, setIndicatorData] = useState<IndicatorData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState(0);

  // Generate mock data based on time period
  const generateMockData = useMemo(() => {
    const periods = {
      '1D': { days: 1, points: 24, interval: '1h' },
      '1W': { days: 7, points: 35, interval: '4h' },
      '1M': { days: 30, points: 30, interval: '1d' },
      '3M': { days: 90, points: 90, interval: '1d' },
      '6M': { days: 180, points: 120, interval: '1d' },
      '1Y': { days: 365, points: 250, interval: '1d' }
    };

    const config = periods[timePeriod];
    const basePrice = 100 + Math.random() * 200;
    const data: PriceData[] = [];
    const now = new Date();

    for (let i = config.points - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);

      // Generate OHLC data
      const open = basePrice + (Math.random() - 0.5) * 20;
      const close = open + (Math.random() - 0.5) * 10;
      const high = Math.max(open, close) + Math.random() * 5;
      const low = Math.min(open, close) - Math.random() * 5;
      const volume = Math.floor(Math.random() * 10000000) + 1000000;

      data.push({
        time: date.toISOString().split('T')[0],
        open: Math.max(open, 1),
        high: Math.max(high, 1),
        low: Math.max(low, 1),
        close: Math.max(close, 1),
        volume
      });
    }

    return data;
  }, [timePeriod, symbol]);

  // Generate indicator data
  const generateIndicatorData = useMemo(() => {
    if (indicator === 'none') return [];

    const data: IndicatorData[] = [];
    const prices = priceData.map(d => d.close);

    if (indicator === 'RSI') {
      // Simple RSI calculation
      for (let i = 14; i < prices.length; i++) {
        const gains = [];
        const losses = [];
        
        for (let j = i - 13; j <= i; j++) {
          const change = prices[j] - prices[j - 1];
          gains.push(change > 0 ? change : 0);
          losses.push(change < 0 ? Math.abs(change) : 0);
        }
        
        const avgGain = gains.reduce((a, b) => a + b, 0) / 14;
        const avgLoss = losses.reduce((a, b) => a + b, 0) / 14;
        const rs = avgGain / (avgLoss || 0.01);
        const rsi = 100 - (100 / (1 + rs));
        
        data.push({
          time: priceData[i].time,
          value: rsi
        });
      }
    } else if (indicator === 'MACD') {
      // Simple MACD calculation
      const ema12 = calculateEMA(prices, 12);
      const ema26 = calculateEMA(prices, 26);
      
      for (let i = 25; i < prices.length; i++) {
        const macd = ema12[i] - ema26[i];
        data.push({
          time: priceData[i].time,
          value: macd
        });
      }
    } else if (indicator === 'SMA') {
      // Simple Moving Average
      const period = 20;
      for (let i = period - 1; i < prices.length; i++) {
        const sum = prices.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
        const sma = sum / period;
        data.push({
          time: priceData[i].time,
          value: sma
        });
      }
    }

    return data;
  }, [priceData, indicator]);

  // Helper function for EMA calculation
  const calculateEMA = (prices: number[], period: number): number[] => {
    const ema: number[] = [];
    const multiplier = 2 / (period + 1);
    
    ema[0] = prices[0];
    for (let i = 1; i < prices.length; i++) {
      ema[i] = (prices[i] * multiplier) + (ema[i - 1] * (1 - multiplier));
    }
    
    return ema;
  };

  useEffect(() => {
    setIsLoading(true);
    setPriceData(generateMockData);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, [generateMockData]);

  useEffect(() => {
    setIndicatorData(generateIndicatorData);
  }, [generateIndicatorData]);

  // Handle mouse wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoomLevel(Math.max(0.5, Math.min(3, zoomLevel + delta)));
  };

  if (isLoading) {
    return (
      <div className={`advanced-chart-container ${className}`} style={{ height: `${height}px` }}>
        <div className="flex items-center justify-center h-full bg-gray-800 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-2"></div>
            <p className="text-gray-400 text-sm">Loading chart...</p>
          </div>
        </div>
      </div>
    );
  }

  const currentPrice = priceData[priceData.length - 1]?.close || 0;
  const previousPrice = priceData[priceData.length - 2]?.close || 0;
  const change = currentPrice - previousPrice;
  const changePercent = (change / previousPrice) * 100;
  const isPositive = change >= 0;

  // Chart dimensions
  const chartHeight = height - 200;
  const chartWidth = 1000; // Increased width for better layout
  const padding = 60; // Increased padding
  
  const prices = priceData.map(d => [d.high, d.low]).flat();
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice;
  
  const xScale = (chartWidth - 2 * padding) / (priceData.length - 1);
  const yScale = (chartHeight - 2 * padding) / priceRange;

  // Render candlestick
  const renderCandlestick = (data: PriceData, index: number) => {
    const x = padding + index * xScale;
    const openY = padding + (maxPrice - data.open) * yScale;
    const closeY = padding + (maxPrice - data.close) * yScale;
    const highY = padding + (maxPrice - data.high) * yScale;
    const lowY = padding + (maxPrice - data.low) * yScale;
    
    const isGreen = data.close >= data.open;
    const color = isGreen ? '#10b981' : '#ef4444';
    const bodyHeight = Math.abs(closeY - openY);
    const bodyY = Math.min(openY, closeY);

    return (
      <g key={index}>
        {/* High-Low line */}
        <line
          x1={x}
          y1={highY}
          x2={x}
          y2={lowY}
          stroke={color}
          strokeWidth="1"
        />
        {/* Open tick */}
        <line
          x1={x - 3}
          y1={openY}
          x2={x}
          y2={openY}
          stroke={color}
          strokeWidth="2"
        />
        {/* Close tick */}
        <line
          x1={x}
          y1={closeY}
          x2={x + 3}
          y2={closeY}
          stroke={color}
          strokeWidth="2"
        />
        {/* Body */}
        <rect
          x={x - 2}
          y={bodyY}
          width="4"
          height={Math.max(bodyHeight, 1)}
          fill={isGreen ? color : 'transparent'}
          stroke={color}
          strokeWidth="1"
        />
      </g>
    );
  };

  // Render line chart
  const renderLineChart = () => {
    const pathData = priceData
      .map((point, index) => {
        const x = padding + index * xScale;
        const y = padding + (maxPrice - point.close) * yScale;
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');

    return (
      <path
        d={pathData}
        fill="none"
        stroke={isPositive ? '#10b981' : '#ef4444'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  };

  // Render indicator
  const renderIndicator = () => {
    if (indicator === 'none' || indicatorData.length === 0) return null;

    const indicatorHeight = 120; // Increased height
    const indicatorY = chartHeight + padding + 30; // Better positioning
    
    let minValue = 0, maxValue = 100;
    if (indicator === 'RSI') {
      minValue = 0;
      maxValue = 100;
    } else if (indicator === 'MACD') {
      const values = indicatorData.map(d => d.value);
      minValue = Math.min(...values);
      maxValue = Math.max(...values);
      // Add some padding to MACD range
      const range = maxValue - minValue;
      minValue -= range * 0.1;
      maxValue += range * 0.1;
    } else if (indicator === 'SMA') {
      const values = indicatorData.map(d => d.value);
      minValue = Math.min(...values);
      maxValue = Math.max(...values);
      // Add some padding to SMA range
      const range = maxValue - minValue;
      minValue -= range * 0.05;
      maxValue += range * 0.05;
    }

    const valueRange = maxValue - minValue;
    const indicatorYScale = indicatorHeight / valueRange;

    const pathData = indicatorData
      .map((point, index) => {
        const dataIndex = priceData.findIndex(p => p.time === point.time);
        if (dataIndex === -1) return null;
        const x = padding + dataIndex * xScale;
        const y = indicatorY + indicatorHeight - (point.value - minValue) * indicatorYScale;
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .filter(Boolean)
      .join(' ');

    return (
      <g>
        {/* Indicator background */}
        <rect
          x={padding}
          y={indicatorY}
          width={chartWidth - 2 * padding}
          height={indicatorHeight}
          fill="rgba(55, 65, 81, 0.2)"
          stroke="#374151"
          strokeWidth="1"
        />
        
        {/* Indicator line */}
        <path
          d={pathData}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2"
        />
        
        {/* RSI levels */}
        {indicator === 'RSI' && (
          <>
            <line x1={padding} y1={indicatorY + 24} x2={chartWidth - padding} y2={indicatorY + 24} stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" />
            <line x1={padding} y1={indicatorY + 96} x2={chartWidth - padding} y2={indicatorY + 96} stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" />
            <text x={chartWidth - padding - 25} y={indicatorY + 30} fontSize="11" fill="#ef4444" fontWeight="bold">80</text>
            <text x={chartWidth - padding - 25} y={indicatorY + 102} fontSize="11" fill="#10b981" fontWeight="bold">20</text>
            <text x={padding + 10} y={indicatorY + 15} fontSize="12" fill="#3b82f6" fontWeight="bold">RSI</text>
          </>
        )}
        
        {/* MACD levels */}
        {indicator === 'MACD' && (
          <>
            <line x1={padding} y1={indicatorY + indicatorHeight/2} x2={chartWidth - padding} y2={indicatorY + indicatorHeight/2} stroke="#6b7280" strokeWidth="1" strokeDasharray="2,2" />
            <text x={padding + 10} y={indicatorY + 15} fontSize="12" fill="#3b82f6" fontWeight="bold">MACD</text>
          </>
        )}
        
        {/* SMA levels */}
        {indicator === 'SMA' && (
          <>
            <text x={padding + 10} y={indicatorY + 15} fontSize="12" fill="#3b82f6" fontWeight="bold">SMA (20)</text>
          </>
        )}
      </g>
    );
  };

  return (
    <div className={`advanced-chart-container ${className}`} style={{ height: `${height}px` }}>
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
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mb-4">
          {/* Time Period Controls */}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <div className="flex gap-1">
              {(['1D', '1W', '1M', '3M', '6M', '1Y'] as TimePeriod[]).map((period) => (
                <button
                  key={period}
                  onClick={() => setTimePeriod(period)}
                  className={`px-3 py-1 text-xs rounded ${
                    timePeriod === period
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          {/* Chart Type Controls */}
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-gray-400" />
            <div className="flex gap-1">
              <button
                onClick={() => setChartType('candlestick')}
                className={`px-3 py-1 text-xs rounded ${
                  chartType === 'candlestick'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Candles
              </button>
              <button
                onClick={() => setChartType('line')}
                className={`px-3 py-1 text-xs rounded ${
                  chartType === 'line'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Line
              </button>
            </div>
          </div>

          {/* Indicator Controls */}
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-gray-400" />
            <select
              value={indicator}
              onChange={(e) => setIndicator(e.target.value as IndicatorType)}
              className="px-3 py-1 text-xs bg-gray-700 text-gray-300 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="none">No Indicator</option>
              <option value="RSI">RSI</option>
              <option value="MACD">MACD</option>
              <option value="SMA">SMA (20)</option>
            </select>
          </div>

          {/* Zoom & Pan Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoomLevel(Math.max(0.5, zoomLevel - 0.2))}
              className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
              disabled={zoomLevel <= 0.5}
            >
              Zoom Out
            </button>
            <span className="text-xs text-gray-400 min-w-[60px] text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel(Math.min(3, zoomLevel + 0.2))}
              className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
              disabled={zoomLevel >= 3}
            >
              Zoom In
            </button>
            <button
              onClick={() => setPanOffset(Math.max(-200, panOffset - 50))}
              className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
              disabled={panOffset <= -200}
            >
              ← Pan
            </button>
            <button
              onClick={() => setPanOffset(Math.min(200, panOffset + 50))}
              className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
              disabled={panOffset >= 200}
            >
              Pan →
            </button>
            <button
              onClick={() => {
                setZoomLevel(1);
                setPanOffset(0);
              }}
              className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Chart */}
        <div className="flex-1 overflow-auto" onWheel={handleWheel}>
          <svg
            width={chartWidth * zoomLevel}
            height={(chartHeight + (indicator !== 'none' ? 150 : 0)) * zoomLevel}
            viewBox={`0 0 ${chartWidth} ${chartHeight + (indicator !== 'none' ? 150 : 0)}`}
            className="w-full"
            style={{ 
              transform: `translateX(${panOffset}px)`,
              minWidth: '100%'
            }}
          >
            {/* Grid */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height={chartHeight} fill="url(#grid)" />

            {/* Chart Content */}
            {chartType === 'candlestick' 
              ? priceData.map((data, index) => renderCandlestick(data, index))
              : renderLineChart()
            }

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
                    stroke="#6b7280"
                    strokeWidth="1"
                  />
                  <text
                    x={padding - 10}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="#9ca3af"
                  >
                    ${price.toFixed(0)}
                  </text>
                </g>
              );
            })}

            {/* X-axis labels */}
            {priceData.map((point, index) => {
              if (index % Math.ceil(priceData.length / 8) !== 0) return null;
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
                    stroke="#6b7280"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={chartHeight - padding + 15}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#9ca3af"
                  >
                    {month}/{day}
                  </text>
                </g>
              );
            })}

            {/* Indicator */}
            {renderIndicator()}
          </svg>
        </div>

        {/* Chart Footer */}
        <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-4">
            <span>Volume: {priceData[priceData.length - 1]?.volume.toLocaleString()}</span>
            <span>Range: ${minPrice.toFixed(2)} - ${maxPrice.toFixed(2)}</span>
            <span>Period: {timePeriod}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: isPositive ? '#10b981' : '#ef4444' }}></div>
            <span>{chartType === 'candlestick' ? 'Candlestick' : 'Line'} Chart</span>
            {indicator !== 'none' && (
              <>
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span>{indicator}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedStockChart;
