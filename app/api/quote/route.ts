import { NextRequest } from 'next/server';

import { 
  createSuccessResponse, 
  createErrorResponse, 
  handleApiError, 
  validateApiKey, 
  validateRequiredParam 
} from '@/core/utils/apiResponse';
import { EXTERNAL_APIS } from '@/core/constants/constants';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get('symbol');
    
    // Validate required parameters
    const paramError = validateRequiredParam(symbol, 'symbol');
    if (paramError) return paramError;

    // Validate API key
    const apiKey = EXTERNAL_APIS.POLYGON.API_KEY;
    const keyError = validateApiKey(apiKey, 'Polygon');
    if (keyError) return keyError;

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    // Try today first, then yesterday as fallback
    let data;
    let response;
    
    try {
      response = await fetch(
        `${EXTERNAL_APIS.POLYGON.BASE_URL}/v1/open-close/${symbol}/${today}?apiKey=${apiKey}`,
        {
          headers: {
            'Accept': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Polygon API error: ${response.statusText}`);
      }

      data = await response.json();
      
      // If today's data is not available, try yesterday
      if (data.status !== 'OK' || data.close === null || data.close === undefined) {
        console.log(`No data for ${today}, trying ${yesterday}`);
        
        response = await fetch(
          `${EXTERNAL_APIS.POLYGON.BASE_URL}/v1/open-close/${symbol}/${yesterday}?apiKey=${apiKey}`,
          {
            headers: {
              'Accept': 'application/json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(`Polygon API error: ${response.statusText}`);
        }

        data = await response.json();
      }
    } catch (error) {
      // If today fails, try yesterday
      console.log(`Error fetching data for ${today}, trying ${yesterday}:`, error);
      
      response = await fetch(
        `${EXTERNAL_APIS.POLYGON.BASE_URL}/v1/open-close/${symbol}/${yesterday}?apiKey=${apiKey}`,
        {
          headers: {
            'Accept': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Polygon API error: ${response.statusText}`);
      }

      data = await response.json();
    }
    
    // Debug logging (can be removed in production)
    console.debug('Polygon response for', symbol, ':', data);
    
    // Check if we have valid data from Polygon
    if (data.status !== 'OK' || data.close === null || data.close === undefined) {
      return createErrorResponse(
        'No valid quote data available for this symbol',
        404,
        'Symbol not found or market data unavailable'
      );
    }
    
    // Calculate change and percent change
    const change = data.close - data.open;
    const percentChange = data.open !== 0 ? (change / data.open) * 100 : 0;
    
    const quoteData = {
      symbol: symbol!,
      current: data.close,
      change: change,
      percentChange: percentChange,
      high: data.high,
      low: data.low,
      open: data.open,
      previousClose: data.close, // Use close as previous close for now
      timestamp: Date.now()
    };
    
    return createSuccessResponse(
      quoteData,
      `Quote data retrieved for ${symbol}`
    );
    
  } catch (error) {
    return handleApiError(error, 'quote API');
  }
}