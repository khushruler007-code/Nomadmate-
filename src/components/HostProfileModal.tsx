import { ArrowRight, BadgeCheck, MapPin, ShieldCheck, Star, X } from 'lucide-react';
import { CLUB_TRIPS } from '../data/clubTrips';
import { ClubTrip, TripHost } from '../types/travel';

interface HostProfileModalProps {
  host: TripHost;
  onClose: () => void;
  onSelectTrip: (trip: ClubTrip) => void;
  onOpenHostBlog?: (hostId: string) => void;
}

export function HostProfileModal({
  host,
  onClose,
  onSelectTrip,
  onOpenHostBlog
}: HostProfileModalProps) {
  const upcomingTrip = host.upcomingTripId
    ? CLUB_TRIPS.find((t) => t.id === host.upcomingTripId)
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${host.name} verified influencer profile`}
    >
      <div className="bg-[#121720] text-[#F5F7FA] rounded-2xl max-w-2xl w-full border border-white/15 overflow-hidden">
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-display text-lg font-bold shrink-0 border border-white/15"
              style={{ backgroundColor: `${host.accentHex}22`, color: host.accentHex }}
            >
              {host.initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide flex items-center gap-1.5">
                {host.verified && <BadgeCheck size={14} className="text-[#38BDF8] shrink-0" />}
                <span className="text-[#38BDF8]">Verified Influencer</span>
                <span aria-hidden="true" className="text-[#7E899B]">
                  ·
                </span>
                <span style={{ color: host.accentHex }}>{host.handle}</span>
              </p>
              <h2 className="font-display text-xl font-bold text-white truncate">{host.name}</h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close influencer profile"
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[78vh] overflow-y-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#A2ACBD] pb-4 border-b border-white/10 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-[#FF7B5C]" />
              {host.baseCity}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-white font-medium">{host.followersLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{host.tripsLed} Trips Hosted</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-semibold text-white">
              <Star size={13} className="fill-[#FBBF24] text-[#FBBF24]" />
              {host.rating.toFixed(2)} Rating
            </span>
          </div>

          <div className="border border-[#38BDF8]/25 rounded-xl p-3.5 bg-[#0F1824] flex items-center gap-2.5 text-xs text-[#CFE6FA]">
            <ShieldCheck size={16} className="text-[#38BDF8] shrink-0" />
            <span>
              <strong>{host.verifiedLabel}:</strong> KYC verified, channel ownership confirmed,
              and accompanied by a full-time NomadMate ground captain.
            </span>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">{host.role}</p>
            <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">{host.bio}</p>
          </div>

          <div className="border border-white/10 rounded-xl p-4 bg-[#171E2A]">
            <p className="text-xs font-semibold text-[#FF7B5C] tracking-wide">
              On-Trip Creator Session
            </p>
            <h3 className="font-display text-lg font-bold text-white mt-1">
              {host.workshopTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#B4BECE] leading-relaxed">
              {host.workshopSummary}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#A2ACBD]">
              Routes previously hosted:{' '}
              <span className="text-white">{host.pastDestinations.join(' · ')}</span>
            </p>
          </div>

          <blockquote className="border border-white/10 rounded-xl p-4 bg-[#0D1117]">
            <p className="text-sm text-[#E2E8F0] leading-relaxed">“{host.guestQuote.text}”</p>
            <footer className="mt-2.5 text-xs text-[#A2ACBD]">
              — {host.guestQuote.author} · {host.guestQuote.batch}
            </footer>
          </blockquote>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {upcomingTrip && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectTrip(upcomingTrip);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF5A36] text-white text-xs font-semibold rounded-lg hover:bg-[#FF7050] transition-colors cursor-pointer"
              >
                Travel with {host.name.split(' ')[0]} ({upcomingTrip.dates})
                <ArrowRight size={15} />
              </button>
            )}

            {onOpenHostBlog && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenHostBlog(host.id);
                }}
                className="px-4 py-2.5 border border-white/15 text-[#E2E8F0] text-xs font-semibold rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                Read Creator Dispatches
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
