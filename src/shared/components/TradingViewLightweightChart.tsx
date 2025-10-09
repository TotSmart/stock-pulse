/**
 * Trading View Lightweight Chart Component
 * =======================================
 * 
 * Alternative implementation using Trading View's lightweight chart widget.
 * More reliable and faster loading than the full widget.
 */

'use client';

import React, { useEffect, useRef } from 'react';

export interface TradingViewLightweightChartProps {
  symbol: string;
  height?: number;
  width?: string | number;
  theme?: 'light' | 'dark';
  className?: string;
}

declare global {
  interface Window {
    TradingView: any;
  }
}

export const TradingViewLightweightChart: React.FC<TradingViewLightweightChartProps> = ({
  symbol,
  height = 400,
  width = '100%',
  theme = 'dark',
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadTradingViewScript = () => {
      return new Promise<void>((resolve, reject) => {
        if (window.TradingView) {
          resolve();
          return;
        }

        const existingScript = document.querySelector('script[src*="tradingview.com/tv.js"]');
        if (existingScript) {
          existingScript.addEventListener('load', () => resolve());
          existingScript.addEventListener('error', () => reject(new Error('Failed to load TradingView script')));
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/tv.js';
        script.async = true;
        script.onload = () => {
          if (isMounted) resolve();
        };
        script.onerror = () => {
          if (isMounted) reject(new Error('Failed to load TradingView script'));
        };
        document.head.appendChild(script);
      });
    };

    const createWidget = async () => {
      try {
        setIsLoading(true);
        setHasError(false);

        await loadTradingViewScript();

        if (!isMounted || !containerRef.current) return;

        // Wait for script to initialize
        await new Promise(resolve => setTimeout(resolve, 200));

        if (!isMounted || !window.TradingView) {
          throw new Error('TradingView not available');
        }

        const uniqueId = `tradingview_lightweight_${symbol}_${Date.now()}`;

        // Create lightweight widget
        new window.TradingView.widget({
          autosize: true,
          symbol: symbol,
          interval: '1D',
          timezone: 'Etc/UTC',
          theme: theme,
          style: '1',
          locale: 'en',
          toolbar_bg: theme === 'dark' ? '#1e1e1e' : '#f1f3f6',
          enable_publishing: false,
          hide_side_toolbar: false,
          hide_legend: false,
          save_image: false,
          details: true,
          hotlist: true,
          calendar: true,
          container_id: uniqueId,
          width: width,
          height: height,
          withdateranges: true,
          range: '1M',
          hide_top_toolbar: false,
          hide_volume: false,
          scalePosition: 'right',
          scaleMode: 'Normal',
          fontFamily: '-apple-system, BlinkMacSystemFont, Trebuchet MS, Roboto, Ubuntu, sans-serif',
          fontSize: '10',
          noTimeScale: false,
          valuescale: 'auto',
          chartOnly: false,
          responsive: true,
          maintainAspectRatio: false,
        });

        // Set loading to false after a delay
        setTimeout(() => {
          if (isMounted) {
            setIsLoading(false);
          }
        }, 2000);

      } catch (error) {
        console.error('Error creating TradingView lightweight widget:', error);
        if (isMounted) {
          setHasError(true);
          setIsLoading(false);
        }
      }
    };

    createWidget();

    return () => {
      isMounted = false;
    };
  }, [symbol, theme, width, height]);

  if (hasError) {
    return (
      <div 
        className={`tradingview-widget-container ${className}`}
        style={{ width: '100%', height: `${height}px` }}
      >
        <div className="flex items-center justify-center h-full bg-gray-800 rounded-lg">
          <div className="text-center">
            <div className="text-gray-400 mb-2">📊</div>
            <p className="text-gray-400 text-sm">Chart temporarily unavailable</p>
            <p className="text-gray-500 text-xs">Please refresh the page</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className={`tradingview-widget-container ${className}`}
      style={{ width: '100%', height: `${height}px` }}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-2"></div>
            <p className="text-gray-400 text-sm">Loading chart...</p>
          </div>
        </div>
      )}
      <div 
        id={`tradingview_lightweight_${symbol}_${Date.now()}`}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default TradingViewLightweightChart;
