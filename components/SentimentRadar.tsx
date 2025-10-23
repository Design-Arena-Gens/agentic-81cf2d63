'use client';

import useSWR from 'swr';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface SentimentItem {
  id: string;
  score: number;
  relevance: string;
  tickers: string[];
}

interface SentimentData {
  overallScore: number;
  trendData: { day: string; score: number }[];
  topPositive: SentimentItem[];
  topNegative: SentimentItem[];
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function SentimentRadar() {
  const { data, error } = useSWR<SentimentData>('/api/market/sentiment-radar', fetcher, {
    refreshInterval: 60000,
  });

  if (error) return <div className="text-red-500 p-4">Failed to load sentiment data</div>;
  if (!data) return <div className="text-gray-400 p-4">Loading sentiment...</div>;

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-green-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getGaugeColor = (score: number) => {
    if (score >= 70) return '#16a34a';
    if (score >= 50) return '#eab308';
    return '#dc2626';
  };

  const lastUpdated = new Date().toLocaleTimeString();

  return (
    <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4 h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Sentiment Radar</h2>
        <span className="text-xs text-gray-500">Last updated: {lastUpdated}</span>
      </div>

      <div className="flex flex-col items-center mb-6">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#27272a"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke={getGaugeColor(data.overallScore)}
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${(data.overallScore / 100) * 351.86} 351.86`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold ${getScoreColor(data.overallScore)}`}>
              {data.overallScore}
            </span>
            <span className="text-xs text-gray-500">Overall Score</span>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-white mb-2">7-Day Trend</h3>
        <ResponsiveContainer width="100%" height={100}>
          <LineChart data={data.trendData}>
            <XAxis 
              dataKey="day" 
              stroke="#6B7280" 
              style={{ fontSize: '10px' }}
            />
            <YAxis 
              stroke="#6B7280" 
              style={{ fontSize: '10px' }}
              domain={[0, 100]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#27272a', 
                border: '1px solid #3f3f46',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="#2563eb" 
              strokeWidth={2}
              dot={{ fill: '#2563eb', r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-green-500 mb-2">Top Positive</h3>
          <div className="space-y-2">
            {data.topPositive.slice(0, 3).map((item) => (
              <div key={item.id} className="bg-zinc-800 rounded p-2 border border-zinc-700">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-base font-bold text-green-500">{item.score}</span>
                  <div className="flex flex-wrap gap-1">
                    {item.tickers.map((ticker) => (
                      <span key={ticker} className="px-1.5 py-0.5 text-xs font-medium bg-blue-600 text-white rounded">
                        {ticker}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-300 line-clamp-2">{item.relevance}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-red-500 mb-2">Top Negative</h3>
          <div className="space-y-2">
            {data.topNegative.slice(0, 3).map((item) => (
              <div key={item.id} className="bg-zinc-800 rounded p-2 border border-zinc-700">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-base font-bold text-red-500">{item.score}</span>
                  <div className="flex flex-wrap gap-1">
                    {item.tickers.map((ticker) => (
                      <span key={ticker} className="px-1.5 py-0.5 text-xs font-medium bg-blue-600 text-white rounded">
                        {ticker}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-300 line-clamp-2">{item.relevance}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
