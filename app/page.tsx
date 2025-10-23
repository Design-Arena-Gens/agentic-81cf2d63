import MarketTickerBar from '@/components/MarketTickerBar';
import GlobalFilterStrip from '@/components/GlobalFilterStrip';
import NewsFeed from '@/components/NewsFeed';
import MoversLosers from '@/components/MoversLosers';
import EventCalendar from '@/components/EventCalendar';
import SentimentRadar from '@/components/SentimentRadar';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <MarketTickerBar />
      <GlobalFilterStrip />
      
      <main className="max-w-screen-2xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <NewsFeed />
          </div>
          
          <div className="lg:col-span-3">
            <MoversLosers />
          </div>
          
          <div className="lg:col-span-3">
            <SentimentRadar />
          </div>
          
          <div className="lg:col-span-12">
            <EventCalendar />
          </div>
        </div>
      </main>
    </div>
  );
}
