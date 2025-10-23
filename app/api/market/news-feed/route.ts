import { NextResponse } from 'next/server';

export async function GET() {
  const mockNews = [
    {
      id: '1',
      title: 'Federal Reserve Signals Potential Rate Cut in Q4',
      summary: 'The Federal Reserve indicated a possible interest rate reduction in the fourth quarter, citing cooling inflation and stable employment data.',
      source: 'REUTERS',
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
      sentiment: 'Positive',
      tickers: ['SPY', 'QQQ', 'DIA'],
      imageUrl: null,
      category: 'Monetary Policy',
      country: 'US'
    },
    {
      id: '2',
      title: 'Tech Sector Rallies on Strong Earnings Reports',
      summary: 'Major technology companies exceeded earnings expectations, driving significant gains across the sector with AI-related stocks leading the charge.',
      source: 'BLOOMBERG',
      timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
      sentiment: 'Positive',
      tickers: ['AAPL', 'MSFT', 'NVDA', 'GOOGL'],
      imageUrl: null,
      category: 'Earnings',
      country: 'US'
    },
    {
      id: '3',
      title: 'Oil Prices Surge Amid Middle East Tensions',
      summary: 'Crude oil prices jumped 4% as geopolitical tensions in the Middle East raised concerns about potential supply disruptions.',
      source: 'CNBC',
      timestamp: new Date(Date.now() - 90 * 60000).toISOString(),
      sentiment: 'Negative',
      tickers: ['USO', 'XLE'],
      imageUrl: null,
      category: 'Commodities',
      country: 'Global'
    },
    {
      id: '4',
      title: 'European Markets Mixed as ECB Holds Rates Steady',
      summary: 'European Central Bank maintained interest rates at current levels, leading to mixed reactions across European equity markets.',
      source: 'FINANCIAL TIMES',
      timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
      sentiment: 'Neutral',
      tickers: ['EZU', 'VGK'],
      imageUrl: null,
      category: 'Monetary Policy',
      country: 'EU'
    },
    {
      id: '5',
      title: 'Bitcoin Breaks $65,000 as Institutional Interest Grows',
      summary: 'Bitcoin surged past $65,000 following increased institutional adoption and positive regulatory developments in major markets.',
      source: 'COINDESK',
      timestamp: new Date(Date.now() - 180 * 60000).toISOString(),
      sentiment: 'Positive',
      tickers: ['BTC', 'ETH'],
      imageUrl: null,
      category: 'Cryptocurrency',
      country: 'Global'
    },
    {
      id: '6',
      title: 'Manufacturing Data Shows Unexpected Contraction',
      summary: 'Latest manufacturing PMI data revealed an unexpected contraction, raising concerns about economic growth momentum.',
      source: 'WALL STREET JOURNAL',
      timestamp: new Date(Date.now() - 240 * 60000).toISOString(),
      sentiment: 'Negative',
      tickers: ['XLI', 'SPY'],
      imageUrl: null,
      category: 'Economic Data',
      country: 'US'
    }
  ];

  return NextResponse.json(mockNews);
}
