'use client';

import useSWR from 'swr';
import { useState } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface StockData {
  ticker: string;
  company: string;
  currentPrice: number;
  changePercent: number;
  changeAmount: number;
  volume: string;
  sparklineData: number[];
}

interface MoversData {
  gainers: StockData[];
  losers: StockData[];
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function MoversLosers() {
  const { data, error } = useSWR<MoversData>('/api/market/movers-losers', fetcher, {
    refreshInterval: 30000,
  });
  const [view, setView] = useState<'gainers' | 'losers'>('gainers');

  if (error) return <div className="text-red-500 p-4">Failed to load data</div>;
  if (!data) return <div className="text-gray-400 p-4">Loading...</div>;

  const displayData = view === 'gainers' ? data.gainers : data.losers;
  const lastUpdated = new Date().toLocaleTimeString();

  return (
    <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4 h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Movers & Losers</h2>
        <span className="text-xs text-gray-500">Last updated: {lastUpdated}</span>
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setView('gainers')}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded transition-colors ${
            view === 'gainers'
              ? 'bg-green-600 text-white'
              : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
          }`}
        >
          Gainers
        </button>
        <button
          onClick={() => setView('losers')}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded transition-colors ${
            view === 'losers'
              ? 'bg-red-600 text-white'
              : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
          }`}
        >
          Losers
        </button>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {displayData.map((stock) => (
          <div key={stock.ticker} className="bg-zinc-800 rounded-lg p-3 border border-zinc-700 hover:border-zinc-600 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-lg font-bold text-white">{stock.ticker}</h3>
                <p className="text-sm text-gray-400">{stock.company}</p>
              </div>
              <div className="text-right">
                <p className="text-base font-bold text-white">${stock.currentPrice.toFixed(2)}</p>
                <p className={`text-sm font-bold ${stock.changePercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </p>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className={`text-sm ${stock.changeAmount >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {stock.changeAmount >= 0 ? '+' : ''}{stock.changeAmount.toFixed(2)}
                </span>
                <span className="text-xs text-gray-500">Vol: {stock.volume}</span>
              </div>
              
              <div className="w-24 h-8">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stock.sparklineData.map((value, index) => ({ index, value }))}>
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke={stock.changePercent >= 0 ? '#16a34a' : '#dc2626'} 
                      strokeWidth={2}
                      dot={false}
                      fill={stock.changePercent >= 0 ? '#16a34a' : '#dc2626'}
                      fillOpacity={0.2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
