import { NextResponse } from 'next/server';

export async function GET() {
  const mockMovers = {
    gainers: [
      {
        ticker: 'NVDA',
        company: 'NVIDIA Corporation',
        currentPrice: 485.32,
        changePercent: 8.45,
        changeAmount: 37.82,
        volume: '52.3M',
        sparklineData: [445, 448, 452, 458, 465, 472, 478, 485]
      },
      {
        ticker: 'AMD',
        company: 'Advanced Micro Devices',
        currentPrice: 142.67,
        changePercent: 6.23,
        changeAmount: 8.37,
        volume: '38.1M',
        sparklineData: [132, 134, 136, 138, 139, 140, 141, 142]
      },
      {
        ticker: 'TSLA',
        company: 'Tesla Inc',
        currentPrice: 248.91,
        changePercent: 5.87,
        changeAmount: 13.81,
        volume: '95.7M',
        sparklineData: [235, 237, 240, 242, 244, 246, 247, 248]
      },
      {
        ticker: 'AAPL',
        company: 'Apple Inc',
        currentPrice: 178.23,
        changePercent: 4.12,
        changeAmount: 7.05,
        volume: '67.2M',
        sparklineData: [171, 172, 174, 175, 176, 177, 177, 178]
      },
      {
        ticker: 'MSFT',
        company: 'Microsoft Corporation',
        currentPrice: 412.56,
        changePercent: 3.89,
        changeAmount: 15.44,
        volume: '28.9M',
        sparklineData: [397, 400, 403, 406, 408, 410, 411, 412]
      }
    ],
    losers: [
      {
        ticker: 'INTC',
        company: 'Intel Corporation',
        currentPrice: 28.45,
        changePercent: -7.23,
        changeAmount: -2.22,
        volume: '78.4M',
        sparklineData: [32, 31.5, 31, 30.5, 30, 29.5, 29, 28.45]
      },
      {
        ticker: 'BA',
        company: 'Boeing Company',
        currentPrice: 165.32,
        changePercent: -5.67,
        changeAmount: -9.94,
        volume: '12.3M',
        sparklineData: [175, 173, 171, 169, 168, 167, 166, 165]
      },
      {
        ticker: 'DIS',
        company: 'Walt Disney Company',
        currentPrice: 89.12,
        changePercent: -4.89,
        changeAmount: -4.58,
        volume: '15.6M',
        sparklineData: [94, 93, 92, 91.5, 91, 90.5, 90, 89]
      },
      {
        ticker: 'PYPL',
        company: 'PayPal Holdings',
        currentPrice: 58.76,
        changePercent: -4.34,
        changeAmount: -2.66,
        volume: '18.9M',
        sparklineData: [61.5, 61, 60.5, 60, 59.5, 59, 58.8, 58.76]
      },
      {
        ticker: 'NFLX',
        company: 'Netflix Inc',
        currentPrice: 445.23,
        changePercent: -3.78,
        changeAmount: -17.49,
        volume: '8.7M',
        sparklineData: [463, 460, 457, 454, 451, 449, 447, 445]
      }
    ]
  };

  return NextResponse.json(mockMovers);
}
