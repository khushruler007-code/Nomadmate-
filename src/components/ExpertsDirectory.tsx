import { useState } from 'react';
import { ArrowRight, BadgeCheck, MapPin, ShieldCheck, Star } from 'lucide-react';
import { CLUB_TRIPS } from '../data/clubTrips';
import { TRIP_HOSTS } from '../data/hostsAndBlogs';
import { ClubTrip, CreatorNiche, TripHost } from '../types/travel';

interface ExpertsDirectoryProps {
  onSelectHost: (host: TripHost) => void;
  onSelectTrip: (trip: ClubTrip) => void;
  onOpenHostModal: () => void;
}

const NICHES: CreatorNiche[] = [
  'All Influencers',
  'Travel & Photography',
  'Food & Culture',
  'Design & Architecture',
  'Adventure & Outdoors'
];

export function ExpertsDirectory({
  onSelectHost,
  onSelectTrip,
  onOpenHostModal
}: ExpertsDirectoryProps) {
  const [selectedNiche, setSelectedNiche] = useState<CreatorNiche>('All Influencers');

  const filteredHosts =
    selectedNiche === 'All Influencers'
      ? TRIP_HOSTS
      : TRIP_HOSTS.filter((h) => h.discipline === selectedNiche);

  return (
    <main className="bg-[#0A0D12] text-[#F5F7FA]">
      {/* Hero Banner */}
      <section className="relative border-b border-white/10 bg-[#0D1117] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FF5A36 0%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-[#FF7B5C] tracking-wide">
                Travel with Influencers · Verified Creator Profiles
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mt-2 leading-[1.08] text-balance">
                Travel in real life with verified creators you already follow.
              </h1>
              <p className="mt-4 text-base text-[#B4BECE] max-w-2xl leading-relaxed">
                Every NomadMate influencer profile is identity-verified, background-checked, and
                route-tested. Join 10–14 community members on trips hosted in person—while our
                operations desk handles stays, permits, and visas.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenHostModal}
              className="self-start lg:self-auto px-5 py-3 bg-[#FF5A36] text-white text-sm font-semibold rounded-lg hover:bg-[#FF7050] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Apply as a Creator Host
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-1.5">
            {NICHES.map((niche) => (
              <button
                key={niche}
                type="button"
                onClick={() => setSelectedNiche(niche)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedNiche === niche
                    ? 'bg-[#FF5A36] text-white'
                    : 'bg-[#141A23] text-[#A2ACBD] border border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {niche}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Influencers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredHosts.map((host) => {
            const upcomingTrip = host.upcomingTripId
              ? CLUB_TRIPS.find((t) => t.id === host.upcomingTripId)
              : undefined;

            return (
              <article
                key={host.id}
                className="border border-white/10 rounded-2xl bg-[#141A23] p-6 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 hover:border-white/20"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center font-display text-xl font-bold border border-white/15 shrink-0"
                      style={{ backgroundColor: `${host.accentHex}20`, color: host.accentHex }}
                    >
                      {host.initials}
                    </div>
                    <div className="text-right text-xs text-[#A2ACBD] tabular-nums">
                      <span className="inline-flex items-center gap-1 font-semibold text-white">
                        <Star size={13} className="fill-[#FBBF24] text-[#FBBF24]" />
                        {host.rating.toFixed(2)}
                      </span>
                      <p className="mt-0.5">{host.tripsLed} batches hosted</p>
                    </div>
                  </div>

                  <p className="mt-5 text-xs text-[#A2ACBD] flex items-center gap-1.5">
                    {host.verified && (
                      <BadgeCheck size={15} className="text-[#38BDF8] shrink-0" />
                    )}
                    <span className="font-semibold text-[#E2E8F0]">Verified Profile</span>
                    <span aria-hidden="true">·</span>
                    <span style={{ color: host.accentHex }} className="font-semibold">
                      {host.handle}
                    </span>
                  </p>

                  <h2 className="font-display text-2xl font-bold text-white mt-1">{host.name}</h2>

                  <p className="text-xs text-[#A2ACBD] mt-1 flex items-center gap-1.5">
                    <MapPin size={12} className="text-[#FF7B5C] shrink-0" />
                    {host.role} · {host.baseCity}
                  </p>

                  <p className="mt-2 text-xs font-medium text-[#CBD5E1] tabular-nums">
                    {host.followersLabel}
                  </p>

                  <p className="mt-3.5 text-sm text-[#B4BECE] leading-relaxed">{host.bio}</p>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-[11px] font-semibold text-[#A2ACBD]">
                      On-Trip Creator Session
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">{host.workshopTitle}</p>
                    <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                      {host.workshopSummary}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectHost(host)}
                    className="px-3.5 py-2 border border-white/15 text-white text-xs font-semibold rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Verified Profile
                  </button>

                  {upcomingTrip ? (
                    <button
                      type="button"
                      onClick={() => onSelectTrip(upcomingTrip)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FF5A36] text-white text-xs font-semibold rounded-lg hover:bg-[#FF7050] transition-colors cursor-pointer"
                    >
                      Join Trip · {upcomingTrip.dates}
                      <ArrowRight size={14} />
                    </button>
                  ) : (
                    <span className="text-xs text-[#8A95A8]">Next dates dropping soon</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How NomadMate Verifies Every Influencer Profile */}
      <section className="border-t border-white/10 bg-[#0D1117] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#38BDF8] tracking-wide flex items-center gap-1.5">
              <ShieldCheck size={16} />
              Verified Creator Standard
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white mt-1.5 text-balance">
              What our Verified Profile badge guarantees on every trip.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-white/10 rounded-2xl p-6 bg-[#141A23]">
              <p className="font-mono text-xs font-semibold text-[#FF7B5C] tabular-nums">01.</p>
              <h3 className="font-display text-lg font-bold text-white mt-3">
                Identity &amp; Channel Verified
              </h3>
              <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">
                Every host completes government ID checks, live social channel ownership
                verification, and a pre-trip safety orientation before listing a batch.
              </p>
            </div>
            <div className="border border-white/10 rounded-2xl p-6 bg-[#141A23]">
              <p className="font-mono text-xs font-semibold text-[#FF7B5C] tabular-nums">02.</p>
              <h3 className="font-display text-lg font-bold text-white mt-3">
                100% In-Person Participation
              </h3>
              <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">
                Verified influencers travel with the group from day one to farewell dinner—never
                dropping in for an hour just to film content.
              </p>
            </div>
            <div className="border border-white/10 rounded-2xl p-6 bg-[#141A23]">
              <p className="font-mono text-xs font-semibold text-[#FF7B5C] tabular-nums">03.</p>
              <h3 className="font-display text-lg font-bold text-white mt-3">
                Post-Trip Audited Ratings
              </h3>
              <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">
                Creator ratings come exclusively from verified paying travelers who completed the
                departure, alongside a full-time NomadMate ground captain.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
