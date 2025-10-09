import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';

import { AdvancedStockChart } from './AdvancedStockChart';

describe('AdvancedStockChart', () => {
  it('should render with correct container structure', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    const container = screen.getByRole('generic');
    expect(container).toBeInTheDocument();
    expect(container).toHaveClass('advanced-chart-container');
  });

  it('should render with custom height', () => {
    render(<AdvancedStockChart symbol="AAPL" height={600} />);
    
    const container = screen.getByRole('generic');
    expect(container).toHaveStyle('height: 600px');
  });

  it('should render with custom className', () => {
    render(<AdvancedStockChart symbol="AAPL" className="custom-class" />);
    
    const container = screen.getByRole('generic');
    expect(container).toHaveClass('advanced-chart-container', 'custom-class');
  });

  it('should display period controls', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    expect(screen.getByText('1D')).toBeInTheDocument();
    expect(screen.getByText('1W')).toBeInTheDocument();
    expect(screen.getByText('1M')).toBeInTheDocument();
    expect(screen.getByText('3M')).toBeInTheDocument();
    expect(screen.getByText('6M')).toBeInTheDocument();
    expect(screen.getByText('1Y')).toBeInTheDocument();
  });

  it('should display chart type controls', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    expect(screen.getByText('Candles')).toBeInTheDocument();
    expect(screen.getByText('Line')).toBeInTheDocument();
  });

  it('should display indicator controls', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    const indicatorSelect = screen.getByDisplayValue('RSI');
    expect(indicatorSelect).toBeInTheDocument();
    expect(screen.getByText('No Indicator')).toBeInTheDocument();
    expect(screen.getByText('MACD')).toBeInTheDocument();
    expect(screen.getByText('SMA (20)')).toBeInTheDocument();
  });

  it('should display zoom controls', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    expect(screen.getByText('Zoom Out')).toBeInTheDocument();
    expect(screen.getByText('Zoom In')).toBeInTheDocument();
    expect(screen.getByText('Reset')).toBeInTheDocument();
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('should display pan controls', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    expect(screen.getByText('← Pan')).toBeInTheDocument();
    expect(screen.getByText('Pan →')).toBeInTheDocument();
  });

  it('should handle period changes', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    const oneWeekButton = screen.getByText('1W');
    fireEvent.click(oneWeekButton);
    
    expect(oneWeekButton).toHaveClass('bg-blue-600');
  });

  it('should handle chart type changes', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    const lineButton = screen.getByText('Line');
    fireEvent.click(lineButton);
    
    expect(lineButton).toHaveClass('bg-blue-600');
  });

  it('should handle indicator changes', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    const indicatorSelect = screen.getByDisplayValue('RSI');
    fireEvent.change(indicatorSelect, { target: { value: 'MACD' } });
    
    expect(indicatorSelect).toHaveValue('MACD');
  });

  it('should handle zoom changes', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    const zoomInButton = screen.getByText('Zoom In');
    fireEvent.click(zoomInButton);
    
    expect(screen.getByText('120%')).toBeInTheDocument();
  });

  it('should handle zoom out', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    const zoomInButton = screen.getByText('Zoom In');
    fireEvent.click(zoomInButton); // First zoom in
    fireEvent.click(zoomInButton); // Second zoom in
    
    const zoomOutButton = screen.getByText('Zoom Out');
    fireEvent.click(zoomOutButton);
    
    expect(screen.getByText('140%')).toBeInTheDocument();
  });

  it('should handle reset', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    const zoomInButton = screen.getByText('Zoom In');
    fireEvent.click(zoomInButton);
    
    const resetButton = screen.getByText('Reset');
    fireEvent.click(resetButton);
    
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('should handle pan changes', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    const panRightButton = screen.getByText('Pan →');
    fireEvent.click(panRightButton);
    
    // Pan buttons should be clickable (no disabled state initially)
    expect(panRightButton).not.toBeDisabled();
  });

  it('should render with different symbols', () => {
    const { rerender } = render(<AdvancedStockChart symbol="AAPL" />);
    
    expect(screen.getByText('AAPL')).toBeInTheDocument();
    
    rerender(<AdvancedStockChart symbol="MSFT" />);
    expect(screen.getByText('MSFT')).toBeInTheDocument();
  });

  it('should show loading state initially', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    // Should show loading initially
    expect(screen.getByText('Loading chart...')).toBeInTheDocument();
  });

  it('should have proper accessibility', () => {
    render(<AdvancedStockChart symbol="AAPL" />);
    
    // Check that buttons have proper roles
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
    
    // Check that select has proper role
    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
  });
});
