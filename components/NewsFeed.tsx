'use client';

import useSWR from 'swr';
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  timestamp: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  tickers: string[];
  imageUrl: string | null;
  category: string;
  country: string;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function NewsFeed() {
  const { data: news, error } = useSWR<NewsItem[]>('/api/market/news-feed', fetcher, {
    refreshInterval: 30000,
  });
  const [category, setCategory] = useState('all');
  const [country, setCountry] = useState('all');

  const getTimeAgo = (timestamp: string) => {
    const minutes = Math.floor((Date.now() - new Date(timestamp).getTime()) / 60000);
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'Positive': return 'bg-green-600';
      case 'Negative': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  if (error) return <div className="text-red-500 p-4">Failed to load news</div>;
  if (!news) return <div className="text-gray-400 p-4">Loading news...</div>;

  const filteredNews = news.filter(item => {
    if (category !== 'all' && item.category !== category) return false;
    if (country !== 'all' && item.country !== country) return false;
    return true;
  });

  const lastUpdated = new Date().toLocaleTimeString();

  return (
    <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4 h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">News Feed</h2>
        <span className="text-xs text-gray-500">Last updated: {lastUpdated}</span>
      </div>

      <div className="flex gap-2 mb-4">
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          className="bg-zinc-800 text-gray-300 text-sm rounded px-3 py-1.5 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="all">All Categories</option>
          <option value="Earnings">Earnings</option>
          <option value="Monetary Policy">Monetary Policy</option>
          <option value="Commodities">Commodities</option>
          <option value="Economic Data">Economic Data</option>
          <option value="Cryptocurrency">Cryptocurrency</option>
        </select>

        <select 
          value={country} 
          onChange={(e) => setCountry(e.target.value)}
          className="bg-zinc-800 text-gray-300 text-sm rounded px-3 py-1.5 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="all">All Countries</option>
          <option value="US">United States</option>
          <option value="EU">European Union</option>
          <option value="Global">Global</option>
        </select>
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {filteredNews.map((item) => (
          <div key={item.id} className="bg-zinc-800 rounded-lg p-4 border border-zinc-700 hover:border-zinc-600 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-base font-semibold text-white leading-tight">{item.title}</h3>
              <span className={`px-2 py-1 text-xs font-medium rounded ${getSentimentColor(item.sentiment)} text-white ml-2 whitespace-nowrap`}>
                {item.sentiment}
              </span>
            </div>
            
            <p className="text-sm text-gray-300 mb-3 line-clamp-2">{item.summary}</p>
            
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {item.tickers.map((ticker) => (
                <span key={ticker} className="px-2 py-1 text-xs font-medium bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer transition-colors">
                  {ticker}
                </span>
              ))}
            </div>
            
            <div className="flex justify-between items-center text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <span className="uppercase font-medium">{item.source}</span>
                <span>•</span>
                <span>{getTimeAgo(item.timestamp)}</span>
              </div>
              <a href="#" className="flex items-center gap-1 text-blue-500 hover:text-blue-400 hover:underline">
                View full article
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
