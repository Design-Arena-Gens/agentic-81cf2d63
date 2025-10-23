import { NextResponse } from 'next/server';

export async function GET() {
  const mockSentiment = {
    overallScore: 68,
    trendData: [
      { day: 'Mon', score: 62 },
      { day: 'Tue', score: 65 },
      { day: 'Wed', score: 63 },
      { day: 'Thu', score: 67 },
      { day: 'Fri', score: 70 },
      { day: 'Sat', score: 69 },
      { day: 'Sun', score: 68 }
    ],
    topPositive: [
      {
        id: '1',
        score: 92,
        relevance: 'AI chip demand continues to exceed supply expectations',
        tickers: ['NVDA', 'AMD']
      },
      {
        id: '2',
        score: 88,
        relevance: 'Strong consumer spending data signals economic resilience',
        tickers: ['SPY', 'XLY']
      },
      {
        id: '3',
        score: 85,
        relevance: 'Tech earnings beat expectations across the board',
        tickers: ['AAPL', 'MSFT', 'GOOGL']
      },
      {
        id: '4',
        score: 82,
        relevance: 'Inflation shows signs of cooling in latest reports',
        tickers: ['TLT', 'GLD']
      },
      {
        id: '5',
        score: 79,
        relevance: 'Renewable energy sector sees increased investment',
        tickers: ['ICLN', 'TAN']
      }
    ],
    topNegative: [
      {
        id: '1',
        score: 28,
        relevance: 'Manufacturing sector shows signs of contraction',
        tickers: ['XLI', 'INTC']
      },
      {
        id: '2',
        score: 32,
        relevance: 'Geopolitical tensions escalate in key regions',
        tickers: ['USO', 'GLD']
      },
      {
        id: '3',
        score: 35,
        relevance: 'Banking sector faces regulatory headwinds',
        tickers: ['XLF', 'JPM']
      },
      {
        id: '4',
        score: 38,
        relevance: 'Commercial real estate concerns persist',
        tickers: ['VNQ', 'IYR']
      },
      {
        id: '5',
        score: 41,
        relevance: 'Labor market shows signs of softening',
        tickers: ['SPY', 'DIA']
      }
    ]
  };

  return NextResponse.json(mockSentiment);
}
