/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AdventureBookingModal } from './components/AdventureBookingModal';
import { AdventuresMarketplace } from './components/AdventuresMarketplace';
import { BlogReaderModal } from './components/BlogReaderModal';
import { BlogsSection } from './components/BlogsSection';
import { BookingsDrawer } from './components/BookingsDrawer';
import { ClubHome } from './components/ClubHome';
import { ExpertsDirectory } from './components/ExpertsDirectory';
import { Footer } from './components/Footer';
import { HostProfileModal } from './components/HostProfileModal';
import { HostTripModal } from './components/HostTripModal';
import { Navbar } from './components/Navbar';
import { TripDetailModal } from './components/TripDetailModal';
import {
  ActiveSection,
  AdventureActivity,
  BlogArticle,
  BookingRecord,
  BucketlistSavedItem,
  ClubTrip,
  TripHost
} from './types/travel';

const STORAGE_SAVED_KEY = 'nomadmate_bucketlist_saved_v1';
const STORAGE_BOOKINGS_KEY = 'nomadmate_bookings_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [selectedTrip, setSelectedTrip] = useState<ClubTrip | null>(null);
  const [selectedHost, setSelectedHost] = useState<TripHost | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [blogHostFilterId, setBlogHostFilterId] = useState<string | null>(null);
  const [selectedActivityState, setSelectedActivityState] = useState<{
    activity: AdventureActivity;
    date?: string;
    guests?: number;
  } | null>(null);
  const [hostModalOpen, setHostModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [savedItems, setSavedItems] = useState<BucketlistSavedItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? (JSON.parse(raw) as BucketlistSavedItem[]) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKINGS_KEY);
      return raw ? (JSON.parse(raw) as BookingRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedItems));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota issues
    }
  }, [bookings]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTrip(null);
        setSelectedHost(null);
        setSelectedArticle(null);
        setSelectedActivityState(null);
        setHostModalOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigateSection = (section: ActiveSection, anchorId?: string) => {
    setActiveSection(section);
    if (section !== 'blogs') {
      setBlogHostFilterId(null);
    }
    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleSave = (activityId: string) => {
    setSavedItems((prev) => {
      const exists = prev.some((item) => item.activityId === activityId);
      if (exists) {
        return prev.filter((item) => item.activityId !== activityId);
      }
      return [
        { activityId, completed: false, savedAt: new Date().toISOString() },
        ...prev
      ];
    });
  };

  const handleToggleCompleted = (activityId: string) => {
    setSavedItems((prev) =>
      prev.map((item) =>
        item.activityId === activityId ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleConfirmBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  const handleOpenHostBlog = (hostId: string) => {
    setBlogHostFilterId(hostId);
    setActiveSection('blogs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const savedIds = savedItems.map((i) => i.activityId);

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0D12] text-[#F5F7FA]">
      <Navbar
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        onOpenBookingsDrawer={() => setDrawerOpen(true)}
        savedAndBookedCount={savedItems.length + bookings.length}
      />

      <div className="flex-1">
        {activeSection === 'home' && (
          <ClubHome
            onSelectTrip={(trip) => setSelectedTrip(trip)}
            onSelectHost={(host) => setSelectedHost(host)}
            onSelectArticle={(article) => setSelectedArticle(article)}
            onGoToAdventures={() => handleNavigateSection('adventures')}
            onGoToExperts={() => handleNavigateSection('experts')}
            onGoToBlogs={() => handleNavigateSection('blogs')}
            onOpenHostModal={() => setHostModalOpen(true)}
          />
        )}

        {activeSection === 'experts' && (
          <ExpertsDirectory
            onSelectHost={(host) => setSelectedHost(host)}
            onSelectTrip={(trip) => setSelectedTrip(trip)}
            onOpenHostModal={() => setHostModalOpen(true)}
          />
        )}

        {activeSection === 'adventures' && (
          <AdventuresMarketplace
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSelectActivity={(activity, date, guests) =>
              setSelectedActivityState({ activity, date, guests })
            }
            onOpenBookingsDrawer={() => setDrawerOpen(true)}
          />
        )}

        {activeSection === 'blogs' && (
          <BlogsSection
            onSelectArticle={(article) => setSelectedArticle(article)}
            initialHostFilterId={blogHostFilterId}
            onClearHostFilter={() => setBlogHostFilterId(null)}
          />
        )}
      </div>

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenHostModal={() => setHostModalOpen(true)}
        onOpenBookingsDrawer={() => setDrawerOpen(true)}
      />

      {selectedTrip && (
        <TripDetailModal
          trip={selectedTrip}
          onClose={() => setSelectedTrip(null)}
          onConfirmBooking={handleConfirmBooking}
          onOpenBookingsDrawer={() => setDrawerOpen(true)}
        />
      )}

      {selectedHost && (
        <HostProfileModal
          host={selectedHost}
          onClose={() => setSelectedHost(null)}
          onSelectTrip={(trip) => setSelectedTrip(trip)}
          onOpenHostBlog={handleOpenHostBlog}
        />
      )}

      {selectedArticle && (
        <BlogReaderModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
          onSelectTrip={(trip) => setSelectedTrip(trip)}
          onSelectAdventure={(activity) => setSelectedActivityState({ activity })}
          onSelectHost={(host) => setSelectedHost(host)}
        />
      )}

      {selectedActivityState && (
        <AdventureBookingModal
          activity={selectedActivityState.activity}
          initialDate={selectedActivityState.date}
          initialGuests={selectedActivityState.guests}
          isSaved={savedIds.includes(selectedActivityState.activity.id)}
          onToggleSave={handleToggleSave}
          onClose={() => setSelectedActivityState(null)}
          onConfirmBooking={handleConfirmBooking}
          onOpenBookingsDrawer={() => setDrawerOpen(true)}
        />
      )}

      <BookingsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        savedItems={savedItems}
        onToggleCompleted={handleToggleCompleted}
        onRemoveSaved={handleToggleSave}
        onBookActivity={(activity) => setSelectedActivityState({ activity })}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onGoToAdventures={() => handleNavigateSection('adventures')}
      />

      <HostTripModal open={hostModalOpen} onClose={() => setHostModalOpen(false)} />
    </div>
  );
}
