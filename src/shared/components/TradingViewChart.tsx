/**
 * Trading View Chart Component
 * ===========================
 * 
 * Integrates Trading View's advanced charting widget for stock analysis.
 * Displays real-time price data with technical indicators and tools.
 */

'use client';

import React, { useEffect, useRef } from 'react';

export interface TradingViewChartProps {
  symbol: string;
  height?: number;
  width?: string | number;
  interval?: '1' | '5' | '15' | '30' | '60' | '240' | '1D' | '1W' | '1M';
  theme?: 'light' | 'dark';
  autosize?: boolean;
  hide_side_toolbar?: boolean;
  hide_legend?: boolean;
  save_image?: boolean;
  details?: boolean;
  hotlist?: boolean;
  calendar?: boolean;
  studies?: string[];
  container_id?: string;
  className?: string;
}

declare global {
  interface Window {
    TradingView: any;
  }
}

export const TradingViewChart: React.FC<TradingViewChartProps> = ({
  symbol,
  height = 400,
  width = '100%',
  interval = '1D',
  theme = 'dark',
  autosize = true,
  hide_side_toolbar = false,
  hide_legend = false,
  save_image = false,
  details = true,
  hotlist = true,
  calendar = true,
  studies = [],
  container_id,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  useEffect(() => {
    let isMounted = true;

    // Load Trading View script if not already loaded
    const loadTradingViewScript = () => {
      return new Promise<void>((resolve, reject) => {
        if (window.TradingView) {
          resolve();
          return;
        }

        // Check if script is already being loaded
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

        // Remove existing widget if it exists
        if (widgetRef.current) {
          try {
            widgetRef.current.remove();
          } catch (error) {
            console.warn('Error removing existing widget:', error);
          }
          widgetRef.current = null;
        }

        // Wait a bit for the script to fully initialize
        await new Promise(resolve => setTimeout(resolve, 100));

        if (!isMounted || !window.TradingView) {
          throw new Error('TradingView not available');
        }

        const uniqueId = container_id || `tradingview_${symbol}_${Date.now()}`;

        // Create new widget with simplified configuration
        widgetRef.current = new window.TradingView.widget({
          autosize,
          symbol: symbol, // Use symbol directly, TradingView will handle the exchange
          interval,
          timezone: 'Etc/UTC',
          theme,
          style: '1',
          locale: 'en',
          toolbar_bg: theme === 'dark' ? '#1e1e1e' : '#f1f3f6',
          enable_publishing: false,
          hide_side_toolbar,
          hide_legend,
          save_image,
          details,
          hotlist,
          calendar,
          studies,
          container_id: uniqueId,
          width,
          height,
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

        // Handle widget ready event
        widgetRef.current.onChartReady(() => {
          if (isMounted) {
            console.log(`TradingView chart ready for ${symbol}`);
            setIsLoading(false);
          }
        });

        // Set a timeout to handle cases where onChartReady doesn't fire
        setTimeout(() => {
          if (isMounted && isLoading) {
            setIsLoading(false);
          }
        }, 5000);

      } catch (error) {
        console.error('Error creating TradingView widget:', error);
        if (isMounted) {
          setHasError(true);
          setIsLoading(false);
        }
      }
    };

    createWidget();

    // Cleanup function
    return () => {
      isMounted = false;
      if (widgetRef.current) {
        try {
          widgetRef.current.remove();
        } catch (error) {
          console.warn('Error removing TradingView widget:', error);
        }
        widgetRef.current = null;
      }
    };
  }, [symbol, interval, theme, autosize, hide_side_toolbar, hide_legend, save_image, details, hotlist, calendar, studies, container_id, width, height]);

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
        id={container_id || `tradingview_${symbol}_${Date.now()}`}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default TradingViewChart;
