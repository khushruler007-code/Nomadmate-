import { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  Headphones,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  TicketCheck
} from 'lucide-react';
import { ADVENTURE_ACTIVITIES, ADVENTURE_LOCATIONS } from '../data/adventures';
import { AdventureActivity, AdventureCategory } from '../types/travel';
import { AdventureFieldPlate, ResilientImage } from './AdventurePlates';

interface AdventuresMarketplaceProps {
  savedIds: string[];
  onToggleSave: (activityId: string) => void;
  onSelectActivity: (activity: AdventureActivity, preferredDate?: string, guestCount?: number) => void;
  onOpenBookingsDrawer: () => void;
}

const CATEGORIES: AdventureCategory[] = [
  'All Adventures',
  'Extreme & Aerial',
  'Water Sports',
  'Land & Safaris',
  'Camping & Stays',
  'Wellness & Culture'
];

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'rating';

export function AdventuresMarketplace({
  savedIds,
  onToggleSave,
  onSelectActivity,
  onOpenBookingsDrawer
}: AdventuresMarketplaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AdventureCategory>('All Adventures');
  const [selectedLocation, setSelectedLocation] = useState<string>('All Cities');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [preferredDate, setPreferredDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  });
  const [guestCount, setGuestCount] = useState<number>(2);

  const filteredActivities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ADVENTURE_ACTIVITIES.filter((act) => {
      const matchesCategory =
        selectedCategory === 'All Adventures' || act.category === selectedCategory;
      const matchesLocation =
        selectedLocation === 'All Cities' || act.location === selectedLocation;
      const matchesQuery =
        !q ||
        act.title.toLowerCase().includes(q) ||
        act.location.toLowerCase().includes(q) ||
        act.state.toLowerCase().includes(q) ||
        act.category.toLowerCase().includes(q) ||
        act.overview.toLowerCase().includes(q);
      return matchesCategory && matchesLocation && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.basePriceInr - b.basePriceInr);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.basePriceInr - a.basePriceInr);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [searchQuery, selectedCategory, selectedLocation, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Adventures');
    setSelectedLocation('All Cities');
    setSortBy('recommended');
  };

  return (
    <main className="bg-[#0A0D12] text-[#F5F7FA]">
      {/* BookMyBucketlist by NomadMate Dark Hero & Search Engine */}
      <section className="relative bg-[#07181A] text-white overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-30">
          <ResilientImage
            src="/src/assets/images/adventure_river_rafting_1797336691494.jpg"
            alt="River rafting backdrop for bookmybucketlist by nomadmate"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#07181A]/85 via-[#08171A]/85 to-[#0A0D12]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-[#2DD4BF] tracking-wide">
                bookmybucketlist by nomadmate
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mt-2 leading-[1.08] text-balance text-white">
                Discover &amp; book verified outdoor adventures across India.
              </h1>
              <p className="mt-3 text-base text-[#B6C7C7] max-w-2xl leading-relaxed">
                Compare stretches, check real safety protocols, and lock instant passes for
                white-water rafting, Himalayan bungee jumping, paragliding, jungle safaris, and
                riverside camps.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenBookingsDrawer}
              className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#14B8A6]/40 bg-[#102426] hover:bg-[#153033] text-xs font-semibold text-[#2DD4BF] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              <Bookmark size={15} />
              Saved Bucketlist ({savedIds.length})
            </button>
          </div>

          {/* Search & Availability Bar */}
          <div className="mt-8 bg-[#121720] text-[#F5F7FA] rounded-2xl p-3 sm:p-4 border border-white/15 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-5 flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#19202C] border border-white/10">
              <Search size={17} className="text-[#2DD4BF] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rafting, bungee, paragliding, Rishikesh..."
                aria-label="Search adventures"
                className="w-full bg-transparent text-sm text-white placeholder:text-[#7E899B] focus:outline-none"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[#19202C] border border-white/10">
              <MapPin size={16} className="text-[#2DD4BF] shrink-0" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                aria-label="Filter by city"
                className="w-full bg-transparent text-sm font-medium text-white focus:outline-none cursor-pointer"
              >
                {ADVENTURE_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} className="bg-[#121720] text-white">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex items-center px-3 py-2.5 rounded-lg bg-[#19202C] border border-white/10">
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                aria-label="Preferred adventure date"
                className="w-full bg-transparent text-sm text-white focus:outline-none tabular-nums"
              />
            </div>

            <div className="md:col-span-2 flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-[#19202C] border border-white/10">
              <span className="text-xs text-[#A2ACBD] whitespace-nowrap">Guests</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuestCount((g) => Math.max(1, g - 1))}
                  aria-label="Decrease guests"
                  className="w-7 h-7 rounded border border-white/15 bg-[#121720] text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  −
                </button>
                <span className="text-sm font-semibold tabular-nums w-4 text-center text-white">
                  {guestCount}
                </span>
                <button
                  type="button"
                  onClick={() => setGuestCount((g) => Math.min(12, g + 1))}
                  aria-label="Increase guests"
                  className="w-7 h-7 rounded border border-white/15 bg-[#121720] text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs, City Strip & Catalog */}
      <section id="adventure-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#14B8A6] text-[#042321]'
                    : 'bg-[#141A23] text-[#A2ACBD] border border-white/10 hover:text-white hover:border-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal size={15} className="text-[#A2ACBD]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort adventures"
              className="text-xs font-semibold text-white bg-[#141A23] border border-white/10 rounded-lg px-3 py-2 focus:outline-none cursor-pointer"
            >
              <option value="recommended" className="bg-[#121720]">
                Sort: Recommended
              </option>
              <option value="price-asc" className="bg-[#121720]">
                Price: Low to High
              </option>
              <option value="price-desc" className="bg-[#121720]">
                Price: High to Low
              </option>
              <option value="rating" className="bg-[#121720]">
                Highest Rated
              </option>
            </select>
          </div>
        </div>

        {/* Destination Quick-Filter Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {ADVENTURE_LOCATIONS.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setSelectedLocation(loc)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedLocation === loc
                    ? 'border-[#14B8A6] bg-[#0F2727] text-[#2DD4BF]'
                    : 'border-white/10 text-[#A2ACBD] hover:border-white/25 hover:text-white'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#A2ACBD] tabular-nums">
            Showing {filteredActivities.length} of {ADVENTURE_ACTIVITIES.length} verified experiences
          </p>
        </div>

        {/* Activity Cards Grid */}
        {filteredActivities.length === 0 ? (
          <div className="mt-10 border border-white/10 rounded-2xl p-12 text-center bg-[#121720]">
            <h3 className="font-display text-xl font-bold text-white">
              No adventures matched those filters
            </h3>
            <p className="mt-2 text-sm text-[#A2ACBD]">
              Try clearing your search keyword or switching back to all locations.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 bg-[#14B8A6] text-[#042321] text-xs font-semibold rounded-lg hover:bg-[#2DD4BF] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredActivities.map((activity) => {
              const isSaved = savedIds.includes(activity.id);
              return (
                <article
                  key={activity.id}
                  className="group border border-white/10 rounded-2xl overflow-hidden bg-[#141A23] flex flex-col transition-transform duration-150 hover:-translate-y-0.5 hover:border-white/20"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#1B2230]">
                    {activity.imageUrl ? (
                      <ResilientImage
                        src={activity.imageUrl}
                        alt={activity.title}
                        fallbackKind={activity.plateKind}
                        fallbackLocation={activity.location}
                        fallbackMeta={activity.elevationOrStretch}
                        fallbackCoords={activity.coordinates}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <AdventureFieldPlate
                        kind={activity.plateKind}
                        coordinates={activity.coordinates}
                        elevationOrStretch={activity.elevationOrStretch}
                        location={`${activity.location}, ${activity.state}`}
                      />
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#A2ACBD]">
                        <span className="truncate">
                          {activity.location} · {activity.duration} · {activity.difficulty}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-white tabular-nums shrink-0">
                          <Star size={13} className="fill-[#FBBF24] text-[#FBBF24]" />
                          {activity.rating.toFixed(2)}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white mt-2 leading-snug tracking-wide">
                        {activity.title}
                      </h3>

                      <p className="mt-1.5 text-xs text-[#2DD4BF] font-medium">
                        {activity.operatorName}
                      </p>

                      <p className="mt-2.5 text-sm text-[#B4BECE] leading-relaxed line-clamp-2">
                        {activity.overview}
                      </p>

                      <p className="mt-3 text-xs text-[#8A95A8] tabular-nums">
                        Age {activity.minAge}+ · Weight {activity.weightRange} ·{' '}
                        {activity.packages.length} packages
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-[#8A95A8]">Starts at</p>
                        <p className="font-display text-xl font-bold text-white tabular-nums">
                          ₹{activity.basePriceInr.toLocaleString('en-IN')}
                          <span className="font-sans text-xs font-normal text-[#A2ACBD]">
                            {' '}
                            / person
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleSave(activity.id)}
                          aria-label={
                            isSaved
                              ? `Remove ${activity.title} from bucketlist`
                              : `Save ${activity.title} to bucketlist`
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isSaved
                              ? 'border-[#14B8A6] bg-[#0F2727] text-[#2DD4BF]'
                              : 'border-white/15 text-[#B4BECE] hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {isSaved ? <Check size={14} /> : <Bookmark size={14} />}
                          {isSaved ? 'Saved' : 'Save'}
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectActivity(activity, preferredDate, guestCount)}
                          className="px-4 py-2 bg-[#14B8A6] text-[#042321] text-xs font-semibold rounded-lg hover:bg-[#2DD4BF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Book Slot
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bucketlistt Trust & Safety Standards Section */}
      <section className="border-t border-white/10 bg-[#0E131B] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2DD4BF] tracking-wide">
              bookmybucketlist by nomadmate · Safety Guarantee
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white mt-1 text-balance">
              Every operator is physically audited before going live.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#141A23] border border-white/10 rounded-xl p-6">
              <ShieldCheck size={22} className="text-[#2DD4BF]" />
              <h3 className="font-display text-lg font-bold text-white mt-4 tracking-wide">
                Verified Local Operators
              </h3>
              <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">
                We partner directly with licensed, IRF/APPI/SANZ/PADI-accredited adventure teams—no
                street touts or unverified resellers.
              </p>
            </div>

            <div className="bg-[#141A23] border border-white/10 rounded-xl p-6">
              <Check size={22} className="text-[#2DD4BF]" />
              <h3 className="font-display text-lg font-bold text-white mt-4 tracking-wide">
                Inspected Gear &amp; Rescue
              </h3>
              <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">
                Harnesses, buoyancy vests, jump cords, and boats are logged against strict safety
                replacement cycles.
              </p>
            </div>

            <div className="bg-[#141A23] border border-white/10 rounded-xl p-6">
              <TicketCheck size={22} className="text-[#2DD4BF]" />
              <h3 className="font-display text-lg font-bold text-white mt-4 tracking-wide">
                Transparent Stretch Pricing
              </h3>
              <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">
                Compare 9 km vs. 26 km rafting or 83m vs. 117m bungee upfront with zero surprise gear
                fees at the riverside.
              </p>
            </div>

            <div className="bg-[#141A23] border border-white/10 rounded-xl p-6">
              <Headphones size={22} className="text-[#2DD4BF]" />
              <h3 className="font-display text-lg font-bold text-white mt-4 tracking-wide">
                24/7 Ground Desk Support
              </h3>
              <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">
                Instant weather-reschedule protection and live WhatsApp &amp; phone coordination with
                launch-site marshals.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
