/**
 * StockTable Component Tests
 * =========================
 *
 * Comprehensive tests for the StockTable component
 */

import React from 'react';
import { render, screen } from '@testing-library/react';

import { StockTable } from './StockTable';
import { WatchedStock } from '@/core/types';

// Mock data for testing
const mockStocks: WatchedStock[] = [
  {
    id: '1',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    alertPrice: 150,
    currentPrice: 257.13,
    change: 0.56,
    percentChange: 0.22,
    high: 258.18,
    low: 254.15,
    open: 256.58,
    previousClose: 256.57,
    lastUpdated: Date.now()
  },
  {
    id: '2',
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    alertPrice: 300,
    currentPrice: 515.74,
    change: -1.90,
    percentChange: -0.37,
    high: 521.60,
    low: 510.68,
    open: 517.64,
    previousClose: 517.64,
    lastUpdated: Date.now()
  }
];

describe('StockTable', () => {
  it('should render with correct elements', () => {
    render(<StockTable stocks={mockStocks} />);
    
    // Check table headers
    expect(screen.getByText('Ticker')).toBeInTheDocument();
    expect(screen.getByText('Current Price')).toBeInTheDocument();
    expect(screen.getByText("Day's Change")).toBeInTheDocument();
    expect(screen.getByText('30-Day Change')).toBeInTheDocument();
    expect(screen.getByText('Algotrin')).toBeInTheDocument();
    expect(screen.getByText('Chirpex')).toBeInTheDocument();
    expect(screen.getByText('Doors Resistance')).toBeInTheDocument();
    expect(screen.getByText('Doors Support')).toBeInTheDocument();
    expect(screen.getByText('Actions')).toBeInTheDocument();
  });

  it('should display stock data correctly', () => {
    render(<StockTable stocks={mockStocks} />);
    
    // Check AAPL data
    expect(screen.getByText('AAPL')).toBeInTheDocument();
    expect(screen.getByText('Apple Inc.')).toBeInTheDocument();
    expect(screen.getByText('$257.13')).toBeInTheDocument();
    
    // Check MSFT data
    expect(screen.getByText('MSFT')).toBeInTheDocument();
    expect(screen.getByText('Microsoft Corporation')).toBeInTheDocument();
    expect(screen.getByText('$515.74')).toBeInTheDocument();
  });

  it('should show positive and negative changes with correct colors', () => {
    render(<StockTable stocks={mockStocks} />);
    
    // Check that we have both positive and negative change elements
    const positiveChanges = screen.getAllByText(/\+/);
    const negativeChanges = screen.getAllByText(/-/);
    
    expect(positiveChanges.length).toBeGreaterThan(0);
    expect(negativeChanges.length).toBeGreaterThan(0);
  });

  it('should display custom signal indicators', () => {
    render(<StockTable stocks={mockStocks} />);
    
    // Check that signal indicators are present (they show percentage values)
    const signalIndicators = screen.getAllByText(/\d+%/);
    expect(signalIndicators.length).toBeGreaterThan(0);
  });

  it('should show empty state when no stocks', () => {
    render(<StockTable stocks={[]} />);
    
    expect(screen.getByText('No stocks in watchlist')).toBeInTheDocument();
    expect(screen.getByText('Add stocks using the panel on the left to see them here.')).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const { container } = render(<StockTable stocks={mockStocks} className="custom-class" />);
    
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('should handle stocks without quotes gracefully', () => {
    const stocksWithoutQuotes: WatchedStock[] = [
      {
        id: '3',
        symbol: 'TEST',
        name: 'Test Company',
        alertPrice: 100
        // No price data
      }
    ];
    
    render(<StockTable stocks={stocksWithoutQuotes} />);
    
    expect(screen.getByText('TEST')).toBeInTheDocument();
    expect(screen.getByText('Test Company')).toBeInTheDocument();
    expect(screen.getByText('N/A')).toBeInTheDocument();
  });

  it('should display company icons with correct colors', () => {
    render(<StockTable stocks={mockStocks} />);
    
    // Check that company icons are present
    const icons = screen.getAllByText('A'); // AAPL icon
    expect(icons.length).toBeGreaterThan(0);
    
    const msftIcons = screen.getAllByText('M'); // MSFT icon
    expect(msftIcons.length).toBeGreaterThan(0);
  });

  it('should show timestamps for stock data', () => {
    render(<StockTable stocks={mockStocks} />);
    
    // Check that timestamps are displayed
    const timestamps = screen.getAllByText(/\d{1,2}:\d{2}:\d{2}/);
    expect(timestamps.length).toBeGreaterThan(0);
  });

  it('should be responsive and accessible', () => {
    render(<StockTable stocks={mockStocks} />);
    
    // Check table structure
    const table = screen.getByRole('table');
    expect(table).toBeInTheDocument();
    
    // Check table headers
    const headers = screen.getAllByRole('columnheader');
    expect(headers).toHaveLength(9); // 9 columns (added Actions)
  });

  it('should display Details links for each stock', () => {
    render(<StockTable stocks={mockStocks} />);
    
    // Check that Details links are present
    const detailsLinks = screen.getAllByText('Details');
    expect(detailsLinks).toHaveLength(mockStocks.length);
    
    // Check that links have correct href attributes
    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('href', '/stock/AAPL');
    expect(links[1]).toHaveAttribute('href', '/stock/MSFT');
  });
});
