import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ActiveSection } from '../types/travel';

interface NavbarProps {
  activeSection: ActiveSection;
  onNavigateSection: (section: ActiveSection, anchorId?: string) => void;
  onOpenBookingsDrawer: () => void;
  savedAndBookedCount: number;
}

export function Navbar({
  activeSection,
  onNavigateSection,
  onOpenBookingsDrawer,
  savedAndBookedCount
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePrimaryCta = () => {
    setMobileMenuOpen(false);
    if (activeSection === 'adventures') {
      onNavigateSection('adventures', 'adventure-catalog');
    } else if (activeSection === 'home') {
      onNavigateSection('home', 'upcoming-trips');
    } else {
      onNavigateSection('home', 'upcoming-trips');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0A0D12]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateSection('home');
          }}
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A36]"
        >
          nomadmate
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A2ACBD]">
          <button
            type="button"
            onClick={() => onNavigateSection('home')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 py-1 border-b-2 ${
              activeSection === 'home'
                ? 'text-white border-[#FF5A36]'
                : 'border-transparent hover:text-white'
            }`}
          >
            Club Home
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('experts')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 py-1 border-b-2 ${
              activeSection === 'experts'
                ? 'text-white border-[#FF5A36]'
                : 'border-transparent hover:text-white'
            }`}
          >
            Influencers
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('adventures')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 py-1 border-b-2 ${
              activeSection === 'adventures'
                ? 'text-[#2DD4BF] border-[#14B8A6]'
                : 'border-transparent hover:text-white'
            }`}
          >
            Adventures
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('blogs')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 py-1 border-b-2 ${
              activeSection === 'blogs'
                ? 'text-white border-[#FF5A36]'
                : 'border-transparent hover:text-white'
            }`}
          >
            Blogs
          </button>

          <button
            type="button"
            onClick={onOpenBookingsDrawer}
            className="whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 py-1 border-b-2 border-transparent hover:text-white tabular-nums"
          >
            {savedAndBookedCount > 0 ? `My Bucketlist (${savedAndBookedCount})` : 'My Bucketlist'}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryCta}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'adventures'
                ? 'bg-[#14B8A6] text-[#042321] hover:bg-[#2DD4BF]'
                : 'bg-[#FF5A36] text-white hover:bg-[#FF7050]'
            }`}
          >
            {activeSection === 'adventures' ? 'Browse Activities' : 'Explore Departures'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0E131B] px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateSection('home');
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeSection === 'home' ? 'bg-white/10 text-[#FF7050]' : 'text-[#F5F7FA]'
            }`}
          >
            Club Home
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateSection('experts');
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeSection === 'experts' ? 'bg-white/10 text-[#FF7050]' : 'text-[#F5F7FA]'
            }`}
          >
            Travel with Experts
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateSection('adventures');
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeSection === 'adventures' ? 'bg-white/10 text-[#2DD4BF]' : 'text-[#F5F7FA]'
            }`}
          >
            Adventures (bookmybucketlist)
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateSection('blogs');
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeSection === 'blogs' ? 'bg-white/10 text-[#FF7050]' : 'text-[#F5F7FA]'
            }`}
          >
            Blogs &amp; Stories
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBookingsDrawer();
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#F5F7FA] tabular-nums"
          >
            {savedAndBookedCount > 0 ? `My Bucketlist (${savedAndBookedCount})` : 'My Bucketlist'}
          </button>
        </div>
      )}
    </header>
  );
}
