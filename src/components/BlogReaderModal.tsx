import { ArrowRight, Check, X } from 'lucide-react';
import { ADVENTURE_ACTIVITIES } from '../data/adventures';
import { CLUB_TRIPS } from '../data/clubTrips';
import { TRIP_HOSTS } from '../data/hostsAndBlogs';
import { AdventureActivity, BlogArticle, ClubTrip, TripHost } from '../types/travel';
import { ResilientImage } from './AdventurePlates';

interface BlogReaderModalProps {
  article: BlogArticle;
  onClose: () => void;
  onSelectTrip: (trip: ClubTrip) => void;
  onSelectAdventure: (activity: AdventureActivity) => void;
  onSelectHost: (host: TripHost) => void;
}

export function BlogReaderModal({
  article,
  onClose,
  onSelectTrip,
  onSelectAdventure,
  onSelectHost
}: BlogReaderModalProps) {
  const relatedTrip = article.relatedTripId
    ? CLUB_TRIPS.find((t) => t.id === article.relatedTripId)
    : undefined;
  const relatedAdventure = article.relatedAdventureId
    ? ADVENTURE_ACTIVITIES.find((a) => a.id === article.relatedAdventureId)
    : undefined;
  const authorHost = article.authorHostId
    ? TRIP_HOSTS.find((h) => h.id === article.authorHostId)
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <article className="bg-[#121720] text-[#F5F7FA] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/15">
        <div className="sticky top-0 z-10 bg-[#121720]/95 backdrop-blur-sm border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0 text-xs text-[#A2ACBD] truncate">
            <span className="text-[#FF7B5C] font-semibold">{article.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.destination}</span>
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{article.readTime}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <header>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight text-balance">
              {article.title}
            </h2>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
              <div>
                <p className="text-sm font-semibold text-white">{article.authorName}</p>
                <p className="text-xs text-[#A2ACBD]">
                  {article.authorRole} · {article.publishedDate}
                </p>
              </div>
              {authorHost && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectHost(authorHost);
                  }}
                  className="px-3.5 py-1.5 rounded-lg border border-white/15 text-xs font-semibold text-[#FF7B5C] hover:bg-white/10 cursor-pointer"
                >
                  View Verified Profile
                </button>
              )}
            </div>
          </header>

          {article.imageUrl && (
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#1A212E] border border-white/10">
              <ResilientImage
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-4 text-base text-[#D4DCE8] leading-relaxed">
            {article.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="border border-white/10 rounded-xl p-5 bg-[#171E2A]">
            <h3 className="font-display text-base font-bold text-white mb-3">
              Key Field Takeaways
            </h3>
            <ul className="space-y-2">
              {article.takeaways.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#B4BECE]">
                  <Check size={15} className="text-[#FF7B5C] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {(relatedTrip || relatedAdventure) && (
            <div className="border border-white/15 rounded-xl p-5 bg-[#161B24] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#A2ACBD]">
                  {relatedTrip ? 'Featured NomadMate Departure' : 'Featured BookMyBucketlist Activity'}
                </p>
                <p className="font-display text-lg font-bold text-white mt-0.5">
                  {relatedTrip ? relatedTrip.title : relatedAdventure?.title}
                </p>
              </div>
              {relatedTrip ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectTrip(relatedTrip);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF5A36] text-white text-xs font-semibold rounded-lg hover:bg-[#FF7050] cursor-pointer whitespace-nowrap shrink-0"
                >
                  View Trip Itinerary
                  <ArrowRight size={14} />
                </button>
              ) : (
                relatedAdventure && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectAdventure(relatedAdventure);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#14B8A6] text-[#042321] text-xs font-semibold rounded-lg hover:bg-[#2DD4BF] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Book Adventure Slot
                    <ArrowRight size={14} />
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
