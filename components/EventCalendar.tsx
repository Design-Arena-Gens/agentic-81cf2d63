'use client';

import useSWR from 'swr';
import { useState } from 'react';

interface CalendarEvent {
  id: string;
  date: string;
  time: string;
  impact: 'High' | 'Medium' | 'Low';
  country: string;
  countryFlag: string;
  category: string;
  event: string;
  actual: string;
  previous: string;
  unit: string;
  tickers: string[];
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function EventCalendar() {
  const { data: events, error } = useSWR<CalendarEvent[]>('/api/market/event-calendar', fetcher, {
    refreshInterval: 60000,
  });
  const [country, setCountry] = useState('all');
  const [showMore, setShowMore] = useState<{ [key: string]: boolean }>({});

  if (error) return <div className="text-red-500 p-4">Failed to load events</div>;
  if (!events) return <div className="text-gray-400 p-4">Loading events...</div>;

  const filteredEvents = events.filter(event => 
    country === 'all' || event.country === country
  );

  const groupedEvents = filteredEvents.reduce((acc, event) => {
    if (!acc[event.date]) acc[event.date] = [];
    acc[event.date].push(event);
    return acc;
  }, {} as { [key: string]: CalendarEvent[] });

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'bg-red-600';
      case 'Medium': return 'bg-orange-600';
      case 'Low': return 'bg-yellow-600';
      default: return 'bg-gray-600';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  const lastUpdated = new Date().toLocaleTimeString();

  return (
    <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Economic Event Calendar</h2>
        <span className="text-xs text-gray-500">Last updated: {lastUpdated}</span>
      </div>

      <div className="mb-4">
        <select 
          value={country} 
          onChange={(e) => setCountry(e.target.value)}
          className="bg-zinc-800 text-gray-300 text-sm rounded px-3 py-1.5 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="all">All Countries</option>
          <option value="US">United States</option>
          <option value="EU">European Union</option>
          <option value="CN">China</option>
        </select>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedEvents).map(([date, dayEvents]) => (
          <div key={date}>
            <h3 className="text-lg font-bold text-white mb-3">{formatDate(date)}</h3>
            <div className="space-y-2">
              {dayEvents.slice(0, showMore[date] ? undefined : 3).map((event) => (
                <div key={event.id} className="bg-zinc-800 rounded-lg p-3 border border-zinc-700 hover:border-zinc-600 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="flex flex-col items-center gap-1 min-w-fit">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${getImpactColor(event.impact)} text-white`}>
                        {event.impact}
                      </span>
                      <span className="text-2xl">{event.countryFlag}</span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <div>
                          <h4 className="text-sm font-semibold text-white">{event.event}</h4>
                          <p className="text-xs text-gray-500">{event.category} • {event.time}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                        <div>
                          <span className="text-gray-500">Actual:</span>
                          <span className="text-white ml-1 font-medium">{event.actual}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Previous:</span>
                          <span className="text-white ml-1 font-medium">{event.previous}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Unit:</span>
                          <span className="text-white ml-1 font-medium">{event.unit}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-2">
                        {event.tickers.map((ticker) => (
                          <span key={ticker} className="px-2 py-0.5 text-xs font-medium bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer transition-colors">
                            {ticker}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {dayEvents.length > 3 && (
                <button
                  onClick={() => setShowMore(prev => ({ ...prev, [date]: !prev[date] }))}
                  className="w-full py-2 text-sm text-blue-500 hover:text-blue-400 font-medium"
                >
                  {showMore[date] ? 'Show less' : `Show ${dayEvents.length - 3} more events`}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
