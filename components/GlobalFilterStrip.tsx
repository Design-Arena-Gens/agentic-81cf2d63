'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

export default function GlobalFilterStrip() {
  const [country, setCountry] = useState('all');
  const [impact, setImpact] = useState<string[]>([]);
  const [timeframe, setTimeframe] = useState('1d');
  const [source, setSource] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleImpact = (level: string) => {
    setImpact(prev => 
      prev.includes(level) ? prev.filter(i => i !== level) : [...prev, level]
    );
  };

  const toggleSource = (src: string) => {
    setSource(prev => 
      prev.includes(src) ? prev.filter(s => s !== src) : [...prev, src]
    );
  };

  return (
    <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-3">
      <div className="max-w-screen-2xl mx-auto flex flex-wrap gap-3 items-center">
        <select 
          value={country} 
          onChange={(e) => setCountry(e.target.value)}
          className="bg-zinc-800 text-gray-300 text-sm rounded px-3 py-1.5 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="all">All Countries</option>
          <option value="us">United States</option>
          <option value="eu">European Union</option>
          <option value="cn">China</option>
          <option value="global">Global</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={() => toggleImpact('high')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
              impact.includes('high')
                ? 'bg-red-600 text-white'
                : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
            }`}
          >
            High
          </button>
          <button
            onClick={() => toggleImpact('medium')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
              impact.includes('medium')
                ? 'bg-orange-600 text-white'
                : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
            }`}
          >
            Medium
          </button>
          <button
            onClick={() => toggleImpact('low')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
              impact.includes('low')
                ? 'bg-yellow-600 text-white'
                : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
            }`}
          >
            Low
          </button>
        </div>

        <select 
          value={timeframe} 
          onChange={(e) => setTimeframe(e.target.value)}
          className="bg-zinc-800 text-gray-300 text-sm rounded px-3 py-1.5 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="1h">1 Hour</option>
          <option value="1d">1 Day</option>
          <option value="1w">1 Week</option>
          <option value="1m">1 Month</option>
        </select>

        <div className="flex gap-2">
          {['Reuters', 'Bloomberg', 'CNBC'].map((src) => (
            <button
              key={src}
              onClick={() => toggleSource(src)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                source.includes(src)
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
              }`}
            >
              {src}
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search ticker or entity..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-800 text-gray-300 text-sm rounded pl-10 pr-3 py-1.5 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>
    </div>
  );
}
