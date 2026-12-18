import { useState } from 'react';
import { ActiveSection } from '../types/travel';

interface FooterProps {
  onNavigateSection: (section: ActiveSection, anchorId?: string) => void;
  onOpenHostModal: () => void;
  onOpenBookingsDrawer: () => void;
}

export function Footer({
  onNavigateSection,
  onOpenHostModal,
  onOpenBookingsDrawer
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#07090D] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-tight">nomadmate</p>
            <p className="mt-3 text-sm text-[#A2ACBD] max-w-sm leading-relaxed">
              Small-group creator expeditions, expert-led journeys, and verified outdoor adventure
              bookings under bookmybucketlist by nomadmate.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-white">Explore</p>
            <ul className="space-y-2 text-[#A2ACBD]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  NomadMate Club Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('experts')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Travel with Influencers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('adventures')}
                  className="hover:text-[#2DD4BF] transition-colors cursor-pointer"
                >
                  bookmybucketlist by nomadmate
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('blogs')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Blogs &amp; Stories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenHostModal}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Host a Community Trip
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBookingsDrawer}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  My Bucketlist &amp; Passes
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white">Departure Drop Alerts</p>
            <p className="mt-1.5 text-xs text-[#A2ACBD]">
              Get early access when new creator batches and adventure slots open.
            </p>
            {subscribed ? (
              <p className="mt-4 text-xs font-medium text-[#2DD4BF]">
                You are on the early-access list for upcoming departures.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-label="Email for departure alerts"
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg bg-[#121720] border border-white/15 text-xs text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#FF5A36]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#FF5A36] text-white text-xs font-semibold rounded-lg hover:bg-[#FF7050] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Join List
                </button>
              </form>
            )}
            {error && <p className="mt-1.5 text-xs text-[#FCA5A5]">{error}</p>}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#7E899B]">
          <p>© {new Date().getFullYear()} NomadMate Travel Pvt. Ltd. All rights reserved.</p>
          <p>Gurugram · Rishikesh · Bir Billing · Global Departures</p>
        </div>
      </div>
    </footer>
  );
}
