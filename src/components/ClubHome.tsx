import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck, Calendar, MapPin, Star, Users } from 'lucide-react';
import { CLUB_TESTIMONIALS, CLUB_TRIPS } from '../data/clubTrips';
import { BLOG_ARTICLES, TRIP_HOSTS } from '../data/hostsAndBlogs';
import { BlogArticle, ClubTrip, TripHost } from '../types/travel';
import { ResilientImage } from './AdventurePlates';

interface ClubHomeProps {
  onSelectTrip: (trip: ClubTrip) => void;
  onSelectHost: (host: TripHost) => void;
  onSelectArticle: (article: BlogArticle) => void;
  onGoToAdventures: () => void;
  onGoToExperts: () => void;
  onGoToBlogs: () => void;
  onOpenHostModal: () => void;
}

const REGIONS = ['All Regions', 'India & Himalayas', 'Europe', 'East Asia'] as const;

export function ClubHome({
  onSelectTrip,
  onSelectHost,
  onSelectArticle,
  onGoToAdventures,
  onGoToExperts,
  onGoToBlogs,
  onOpenHostModal
}: ClubHomeProps) {
  const [selectedRegion, setSelectedRegion] = useState<(typeof REGIONS)[number]>('All Regions');

  const filteredTrips =
    selectedRegion === 'All Regions'
      ? CLUB_TRIPS
      : CLUB_TRIPS.filter((t) => t.region === selectedRegion);

  const featuredHosts = TRIP_HOSTS.slice(0, 4);
  const featuredStories = BLOG_ARTICLES.slice(0, 3);

  return (
    <main className="bg-[#0A0D12] text-[#F5F7FA]">
      {/* Section 1: Vibrant Dark Skaya-style Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[420px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FF5A36 0%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-sm font-semibold text-[#FF7B5C] tracking-wide mb-4">
                  NomadMate Travel Club · Travel with Verified Influencers
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.06] text-balance">
                  Travel with your favourite influencers and crews who stay friends for life.
                </h1>
                <p className="mt-5 text-base sm:text-lg text-[#B4BECE] leading-relaxed max-w-xl">
                  Skip chaotic group tours and endless spreadsheets. Join 10–14 community members
                  on trips hosted in person by verified travel, food, and outdoor creators—with
                  stays, permits, and visas handled end to end.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#upcoming-trips"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF5A36] text-white text-sm font-semibold rounded-lg hover:bg-[#FF7050] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Explore Upcoming Trips
                  <ArrowRight size={16} />
                </a>
                <button
                  type="button"
                  onClick={onGoToAdventures}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-white/20 bg-[#121720] text-[#2DD4BF] text-sm font-semibold rounded-lg hover:border-[#14B8A6] hover:bg-[#152229] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  bookmybucketlist by nomadmate
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] rounded-2xl overflow-hidden bg-[#141A23] border border-white/10">
                <ResilientImage
                  src="/src/assets/images/hero_nomadmate_expedition_1797336690227.jpg"
                  alt="NomadMate travelers walking along a sunlit Ladakh mountain ridge"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D12]/90 via-black/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#FF927A] tracking-wide">
                      Hosted by Kabir Mehta (@kabir.outdoors) · 3 Spots Left
                    </p>
                    <p className="font-display text-xl font-semibold mt-1 tracking-wide">
                      Ladakh High Passes &amp; Starlight Ridge
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectTrip(CLUB_TRIPS[0])}
                    className="self-start sm:self-auto px-4 py-2 bg-white text-[#0A0D12] text-xs font-semibold rounded-lg hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Itinerary
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column Club Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-xl bg-[#121720] divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                2,400+
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#A2ACBD]">
                Solo &amp; friend travelers hosted since 2023
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                100% Verified
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#A2ACBD]">
                Identity &amp; route-audited influencer hosts
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                18 Countries
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#A2ACBD]">
                Routes across Asia, Europe &amp; Himalayas
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#FBBF24] tabular-nums">
                4.92 / 5
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#A2ACBD]">
                Average post-trip community rating
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Upcoming Curated Departures */}
      <section
        id="upcoming-trips"
        className="border-t border-white/10 bg-[#0D1117] py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#FF7B5C] tracking-wide">
                Upcoming Departures
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1 text-balance">
                Small-batch trips open for reservation
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#141A23] rounded-lg border border-white/10">
              {REGIONS.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedRegion === region
                      ? 'bg-[#FF5A36] text-white'
                      : 'text-[#A2ACBD] hover:text-white'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredTrips.map((trip) => {
              const hostObj = TRIP_HOSTS.find((h) => h.id === trip.hostId);
              return (
                <article
                  key={trip.id}
                  className="group border border-white/10 rounded-2xl overflow-hidden bg-[#141A23] flex flex-col transition-transform duration-150 hover:-translate-y-0.5 hover:border-white/20"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#1B2230]">
                    <ResilientImage
                      src={trip.imageUrl}
                      alt={trip.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#A2ACBD] tabular-nums">
                        <span>{trip.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{trip.durationDays} Days</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#FF856B] font-semibold">
                          {trip.spotsLeft} spots left
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-white mt-2 leading-snug tracking-wide">
                        {trip.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">
                        {trip.subtitle}
                      </p>

                      <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[#B4BECE]">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} className="shrink-0 text-[#FF7B5C]" />
                          <span className="truncate">{trip.destination}</span>
                        </div>
                        <div className="flex items-center gap-1.5 tabular-nums">
                          <Calendar size={14} className="shrink-0 text-[#FF7B5C]" />
                          <span className="truncate">{trip.dates}</span>
                        </div>
                        <div className="flex items-center gap-1.5 tabular-nums">
                          <Users size={14} className="shrink-0 text-[#FF7B5C]" />
                          <span>Max {trip.groupSizeMax} guests</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#A2ACBD] flex items-center gap-1 flex-wrap">
                          <span>Hosted by</span>
                          {hostObj ? (
                            <button
                              type="button"
                              onClick={() => onSelectHost(hostObj)}
                              className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#FF7B5C] underline-offset-2 hover:underline cursor-pointer"
                            >
                              {trip.hostName}
                              <BadgeCheck size={13} className="text-[#38BDF8]" />
                            </button>
                          ) : (
                            <span className="font-semibold text-white">{trip.hostName}</span>
                          )}
                          <span className="text-[#7E899B]">{trip.hostHandle}</span>
                        </p>
                        <p className="font-display text-xl font-bold text-white tabular-nums mt-0.5">
                          ₹{trip.priceInr.toLocaleString('en-IN')}{' '}
                          <span className="font-sans text-xs font-normal text-[#A2ACBD]">
                            / person
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectTrip(trip)}
                        className="px-4 py-2.5 bg-[#FF5A36] text-white text-xs font-semibold rounded-lg hover:bg-[#FF7050] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        View Itinerary
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Travel with Influencers (Verified Creator Lineup) */}
      <section className="border-t border-white/10 bg-[#0A0D12] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#FF7B5C] tracking-wide">
                Travel with Influencers
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1 text-balance">
                Verified creators hosting small-group journeys in person
              </h2>
            </div>

            <button
              type="button"
              onClick={onGoToExperts}
              className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 text-white text-xs font-semibold rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Meet All {TRIP_HOSTS.length} Verified Influencers
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHosts.map((host) => (
              <button
                key={host.id}
                type="button"
                onClick={() => onSelectHost(host)}
                className="text-left border border-white/10 rounded-2xl bg-[#141A23] p-5 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 hover:border-white/25 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-display text-base font-bold border border-white/15"
                      style={{ backgroundColor: `${host.accentHex}20`, color: host.accentHex }}
                    >
                      {host.initials}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-white tabular-nums">
                      <Star size={12} className="fill-[#FBBF24] text-[#FBBF24]" />
                      {host.rating.toFixed(2)}
                    </span>
                  </div>

                  <p className="mt-4 text-xs text-[#A2ACBD] flex items-center gap-1.5">
                    {host.verified && <BadgeCheck size={14} className="text-[#38BDF8] shrink-0" />}
                    <span className="text-[#E2E8F0] font-semibold">Verified</span>
                    <span aria-hidden="true">·</span>
                    <span style={{ color: host.accentHex }} className="font-semibold truncate">
                      {host.handle}
                    </span>
                  </p>
                  <h3 className="font-display text-xl font-bold text-white mt-1">{host.name}</h3>
                  <p className="text-xs text-[#A2ACBD] mt-0.5">{host.role}</p>
                  <p className="text-[11px] font-medium text-[#CBD5E1] mt-1.5 tabular-nums">
                    {host.followersLabel}
                  </p>

                  <p className="mt-3 text-xs text-[#B4BECE] leading-relaxed line-clamp-2">
                    {host.workshopTitle}: {host.workshopSummary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[#8A95A8] tabular-nums">{host.tripsLed} trips led</span>
                  <span className="font-semibold text-[#FF7B5C]">Verified Profile →</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: How NomadMate Works + Host a Trip */}
      <section id="how-it-works" className="border-t border-white/10 bg-[#10151E] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#FF7B5C] tracking-wide">The Club Model</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1 text-balance">
              Built for people who hate tourist traps and solo logistics.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-white/10 rounded-2xl p-7 bg-[#151C28]">
              <p className="font-mono text-xs font-semibold text-[#FF7B5C] tabular-nums">01.</p>
              <h3 className="font-display text-xl font-semibold text-white mt-3 tracking-wide">
                Pick a Creator-Led Batch
              </h3>
              <p className="mt-2.5 text-sm text-[#B4BECE] leading-relaxed">
                Every NomadMate departure is hosted by a verified travel, culinary, or outdoor
                influencer who shapes the route around hidden tables, trails, and local studios.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-7 bg-[#151C28]">
              <p className="font-mono text-xs font-semibold text-[#FF7B5C] tabular-nums">02.</p>
              <h3 className="font-display text-xl font-semibold text-white mt-3 tracking-wide">
                Visas, Stays &amp; Transfers Done
              </h3>
              <p className="mt-2.5 text-sm text-[#B4BECE] leading-relaxed">
                From Schengen visa packets and inner-line permits to private airport pickups and
                boutique rooms—our operations desk prepares everything weeks before takeoff.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-7 bg-[#151C28]">
              <p className="font-mono text-xs font-semibold text-[#FF7B5C] tabular-nums">03.</p>
              <h3 className="font-display text-xl font-semibold text-white mt-3 tracking-wide">
                Meet Your Crew Before Day One
              </h3>
              <p className="mt-2.5 text-sm text-[#B4BECE] leading-relaxed">
                You join a pre-trip crew circle two weeks prior, coordinate flights effortlessly,
                and land knowing you have 10–14 thoughtful travel companions ready to go.
              </p>
            </div>
          </div>

          <div className="mt-12 border border-[#FF5A36]/30 rounded-2xl p-7 sm:p-9 bg-[#1A1518] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#FF856B] tracking-wide">
                For Influencers &amp; Community Builders
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5 text-balance">
                Want to host your own NomadMate trip with your followers?
              </h3>
              <p className="mt-2 text-sm text-[#D1C7C7] leading-relaxed">
                You bring your community and creative theme. We handle route scouting, vendor
                payments, ground captains, visas, and traveler support.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenHostModal}
              className="self-start lg:self-auto px-6 py-3 bg-[#FF5A36] text-white text-sm font-semibold rounded-lg hover:bg-[#FF7050] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Apply to Host a Trip
            </button>
          </div>
        </div>
      </section>

      {/* Section 5: Traveler Stories, Journal Dispatches & Bridge to BookMyBucketlist */}
      <section className="bg-[#0A0D12] py-16 lg:py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#FF7B5C] tracking-wide">
                Traveler Stories &amp; Journal
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white mt-1">
                Stories from recent departures
              </h2>
            </div>

            <button
              type="button"
              onClick={onGoToBlogs}
              className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-semibold text-[#FF7B5C] hover:text-[#FF927A] cursor-pointer"
            >
              Open All Blogs &amp; Field Dispatches
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLUB_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="bg-[#121720] border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-[#E2E8F0] leading-relaxed">“{item.quote}”</p>
                <footer className="mt-6 pt-4 border-t border-white/10">
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-[#A2ACBD] mt-0.5">
                    {item.role} · {item.trip}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* 3 Editorial Dispatches Preview */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredStories.map((story) => (
              <article
                key={story.id}
                className="border border-white/10 rounded-2xl bg-[#141A23] p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#A2ACBD] tabular-nums">
                    <span className="text-[#FF7B5C] font-semibold">{story.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{story.readTime}</span>
                  </p>
                  <h3 className="font-display text-lg font-bold text-white mt-2 leading-snug">
                    {story.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#B4BECE] leading-relaxed line-clamp-2">
                    {story.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[#A2ACBD]">{story.authorName}</span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(story)}
                    className="font-semibold text-[#FF7B5C] hover:text-[#FF927A] cursor-pointer"
                  >
                    Read Story →
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Dedicated Bridge into the Adventures Tab (bookmybucketlist by nomadmate) */}
          <div className="mt-14 bg-[#0E1A1C] border border-[#14B8A6]/30 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#2DD4BF] tracking-wide">
                bookmybucketlist by nomadmate
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2 text-balance">
                Looking for single-day thrills instead of a full week away?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#B6C7C7] leading-relaxed max-w-xl">
                Switch to our dedicated Adventures marketplace to compare and instantly book
                white-water rafting, Himalayan bungee jumps, Bir Billing paragliding, wildlife
                safaris, and riverside camps with audited local operators.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onGoToAdventures}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#14B8A6] text-[#042321] text-sm font-semibold rounded-lg hover:bg-[#2DD4BF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open BookMyBucketlist Adventures
                  <ArrowRight size={16} />
                </button>
                <span className="text-xs text-[#94A8A8]">
                  Rishikesh · Bir Billing · Tehri Lake · Jim Corbett · Jaipur · Goa
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 min-h-[240px] bg-[#132225]">
              <ResilientImage
                src="/src/assets/images/adventure_river_rafting_1797336691494.jpg"
                alt="White-water river rafting in Rishikesh via bookmybucketlist by nomadmate"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
