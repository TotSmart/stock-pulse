/**
 * Trading View Chart Component Tests
 * ==================================
 * 
 * Tests for the TradingViewChart component integration.
 */

import React from 'react';
import { render, screen } from '@testing-library/react';

import { TradingViewChart } from './TradingViewChart';

// Mock TradingView global
const mockTradingViewWidget = jest.fn();
const mockRemove = jest.fn();

// Mock window.TradingView
Object.defineProperty(window, 'TradingView', {
  value: {
    widget: mockTradingViewWidget,
  },
  writable: true,
});

// Mock DOM methods
const mockCreateElement = jest.fn();
const mockAppendChild = jest.fn();

Object.defineProperty(document, 'createElement', {
  value: mockCreateElement,
  writable: true,
});

Object.defineProperty(document.head, 'appendChild', {
  value: mockAppendChild,
  writable: true,
});

describe('TradingViewChart', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockTradingViewWidget.mockReturnValue({
      remove: mockRemove,
      onChartReady: jest.fn(),
    });
    
    // Mock createElement to return a simple div
    mockCreateElement.mockImplementation((tagName) => {
      if (tagName === 'script') {
        return {
          src: '',
          async: false,
          onload: null,
          onerror: null,
        };
      }
      return document.createElement(tagName);
    });
  });

  it('should render with correct container structure', () => {
    render(<TradingViewChart symbol="AAPL" />);
    
    const container = screen.getByRole('generic');
    expect(container).toBeInTheDocument();
    expect(container).toHaveClass('tradingview-widget-container');
  });

  it('should render with custom height', () => {
    render(<TradingViewChart symbol="AAPL" height={600} />);
    
    const container = screen.getByRole('generic');
    expect(container).toHaveStyle('height: 600px');
  });

  it('should render with custom className', () => {
    render(<TradingViewChart symbol="AAPL" className="custom-class" />);
    
    const container = screen.getByRole('generic');
    expect(container).toHaveClass('tradingview-widget-container', 'custom-class');
  });

  it('should render with different symbols', () => {
    const { rerender } = render(<TradingViewChart symbol="AAPL" />);
    
    expect(screen.getByRole('generic')).toBeInTheDocument();
    
    rerender(<TradingViewChart symbol="MSFT" />);
    expect(screen.getByRole('generic')).toBeInTheDocument();
  });

  it('should handle different intervals', () => {
    const { rerender } = render(<TradingViewChart symbol="AAPL" interval="1D" />);
    expect(screen.getByRole('generic')).toBeInTheDocument();
    
    rerender(<TradingViewChart symbol="AAPL" interval="60" />);
    expect(screen.getByRole('generic')).toBeInTheDocument();
  });

  it('should handle different themes', () => {
    const { rerender } = render(<TradingViewChart symbol="AAPL" theme="dark" />);
    expect(screen.getByRole('generic')).toBeInTheDocument();
    
    rerender(<TradingViewChart symbol="AAPL" theme="light" />);
    expect(screen.getByRole('generic')).toBeInTheDocument();
  });

  it('should render with studies configuration', () => {
    render(
      <TradingViewChart 
        symbol="AAPL" 
        studies={['RSI@tv-basicstudies', 'MACD@tv-basicstudies']} 
      />
    );
    
    expect(screen.getByRole('generic')).toBeInTheDocument();
  });

  it('should render with all configuration options', () => {
    render(
      <TradingViewChart 
        symbol="AAPL"
        height={500}
        width="100%"
        interval="1D"
        theme="dark"
        autosize={true}
        hide_side_toolbar={false}
        hide_legend={false}
        save_image={true}
        details={true}
        hotlist={true}
        calendar={true}
        studies={['RSI@tv-basicstudies']}
        container_id="custom-container"
        className="custom-class"
      />
    );
    
    const container = screen.getByRole('generic');
    expect(container).toBeInTheDocument();
    expect(container).toHaveClass('tradingview-widget-container', 'custom-class');
    expect(container).toHaveStyle('height: 500px');
  });

  it('should handle missing symbol gracefully', () => {
    render(<TradingViewChart symbol="" />);
    
    const container = screen.getByRole('generic');
    expect(container).toBeInTheDocument();
  });

  it('should render with default props', () => {
    render(<TradingViewChart symbol="AAPL" />);
    
    const container = screen.getByRole('generic');
    expect(container).toBeInTheDocument();
    expect(container).toHaveStyle('height: 400px'); // Default height
  });
});
