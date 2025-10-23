'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TickerData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

export default function MarketTickerBar() {
  const [tickers, setTickers] = useState<TickerData[]>([
    { symbol: 'SPY', price: 445.32, change: 3.21, changePercent: 0.73 },
    { symbol: 'QQQ', price: 378.45, change: 5.67, changePercent: 1.52 },
    { symbol: 'DIA', price: 348.91, change: -1.23, changePercent: -0.35 },
    { symbol: 'BTC', price: 65432.10, change: 1234.56, changePercent: 1.92 },
    { symbol: 'ETH', price: 3245.67, change: 87.34, changePercent: 2.76 },
    { symbol: 'NVDA', price: 485.32, change: 37.82, changePercent: 8.45 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prev => prev.map(ticker => ({
        ...ticker,
        price: ticker.price + (Math.random() - 0.5) * 2,
        change: ticker.change + (Math.random() - 0.5) * 0.5,
        changePercent: ticker.changePercent + (Math.random() - 0.5) * 0.1,
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sticky top-0 z-50 bg-zinc-900 border-b border-zinc-800">
      <div className="overflow-hidden">
        <div className="flex animate-scroll md:animate-none md:justify-center gap-6 px-4 py-3">
          {tickers.map((ticker) => (
            <div key={ticker.symbol} className="flex items-center gap-2 min-w-fit">
              <span className="text-sm font-semibold text-white">{ticker.symbol}</span>
              <span className="text-sm text-gray-300">${ticker.price.toFixed(2)}</span>
              <div className={`flex items-center gap-1 text-xs ${ticker.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {ticker.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                <span>{ticker.changePercent >= 0 ? '+' : ''}{ticker.changePercent.toFixed(2)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
