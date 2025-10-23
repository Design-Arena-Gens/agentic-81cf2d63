import { NextResponse } from 'next/server';

export async function GET() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(dayAfter.getDate() + 2);

  const mockEvents = [
    {
      id: '1',
      date: today.toISOString().split('T')[0],
      time: '08:30',
      impact: 'High',
      country: 'US',
      countryFlag: '🇺🇸',
      category: 'Employment',
      event: 'Non-Farm Payrolls',
      actual: '187K',
      previous: '209K',
      unit: 'Jobs',
      tickers: ['SPY', 'DIA', 'QQQ']
    },
    {
      id: '2',
      date: today.toISOString().split('T')[0],
      time: '10:00',
      impact: 'Medium',
      country: 'US',
      countryFlag: '🇺🇸',
      category: 'Sentiment',
      event: 'Consumer Confidence Index',
      actual: '106.1',
      previous: '108.7',
      unit: 'Index',
      tickers: ['SPY', 'XLY']
    },
    {
      id: '3',
      date: today.toISOString().split('T')[0],
      time: '14:00',
      impact: 'High',
      country: 'US',
      countryFlag: '🇺🇸',
      category: 'Monetary Policy',
      event: 'FOMC Meeting Minutes',
      actual: '-',
      previous: '-',
      unit: '-',
      tickers: ['SPY', 'TLT', 'GLD']
    },
    {
      id: '4',
      date: tomorrow.toISOString().split('T')[0],
      time: '03:00',
      impact: 'High',
      country: 'EU',
      countryFlag: '🇪🇺',
      category: 'Inflation',
      event: 'CPI Year-over-Year',
      actual: '-',
      previous: '5.3%',
      unit: '%',
      tickers: ['EZU', 'VGK']
    },
    {
      id: '5',
      date: tomorrow.toISOString().split('T')[0],
      time: '08:30',
      impact: 'Medium',
      country: 'US',
      countryFlag: '🇺🇸',
      category: 'Housing',
      event: 'Building Permits',
      actual: '-',
      previous: '1.44M',
      unit: 'Units',
      tickers: ['XHB', 'ITB']
    },
    {
      id: '6',
      date: tomorrow.toISOString().split('T')[0],
      time: '10:30',
      impact: 'Low',
      country: 'US',
      countryFlag: '🇺🇸',
      category: 'Energy',
      event: 'Crude Oil Inventories',
      actual: '-',
      previous: '-2.2M',
      unit: 'Barrels',
      tickers: ['USO', 'XLE']
    },
    {
      id: '7',
      date: dayAfter.toISOString().split('T')[0],
      time: '02:00',
      impact: 'High',
      country: 'CN',
      countryFlag: '🇨🇳',
      category: 'GDP',
      event: 'GDP Growth Rate',
      actual: '-',
      previous: '4.9%',
      unit: '%',
      tickers: ['FXI', 'MCHI']
    },
    {
      id: '8',
      date: dayAfter.toISOString().split('T')[0],
      time: '08:30',
      impact: 'Medium',
      country: 'US',
      countryFlag: '🇺🇸',
      category: 'Manufacturing',
      event: 'Durable Goods Orders',
      actual: '-',
      previous: '0.2%',
      unit: '%',
      tickers: ['XLI', 'SPY']
    }
  ];

  return NextResponse.json(mockEvents);
}
