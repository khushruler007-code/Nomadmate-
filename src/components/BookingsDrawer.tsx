import { useState } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import { ADVENTURE_ACTIVITIES } from '../data/adventures';
import { AdventureActivity, BookingRecord, BucketlistSavedItem } from '../types/travel';

interface BookingsDrawerProps {
  open: boolean;
  onClose: () => void;
  savedItems: BucketlistSavedItem[];
  onToggleCompleted: (activityId: string) => void;
  onRemoveSaved: (activityId: string) => void;
  onBookActivity: (activity: AdventureActivity) => void;
  bookings: BookingRecord[];
  onCancelBooking: (bookingId: string) => void;
  onGoToAdventures: () => void;
}

export function BookingsDrawer({
  open,
  onClose,
  savedItems,
  onToggleCompleted,
  onRemoveSaved,
  onBookActivity,
  bookings,
  onCancelBooking,
  onGoToAdventures
}: BookingsDrawerProps) {
  const [tab, setTab] = useState<'bucketlist' | 'passes'>('bucketlist');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="My Bucketlist and Confirmed Passes"
    >
      <div className="bg-[#121720] text-[#F5F7FA] w-full max-w-lg h-full flex flex-col border-l border-white/15">
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#2DD4BF]">nomadmate · bookmybucketlist</p>
            <h2 className="font-display text-xl font-bold text-white">
              My Bucketlist &amp; Passes
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 pt-4">
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#181F2B] rounded-lg border border-white/10">
            <button
              type="button"
              onClick={() => setTab('bucketlist')}
              className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                tab === 'bucketlist'
                  ? 'bg-[#14B8A6] text-[#042321]'
                  : 'text-[#A2ACBD] hover:text-white'
              }`}
            >
              Saved Bucketlist ({savedItems.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('passes')}
              className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                tab === 'passes'
                  ? 'bg-[#FF5A36] text-white'
                  : 'text-[#A2ACBD] hover:text-white'
              }`}
            >
              Confirmed Passes ({bookings.length})
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {tab === 'bucketlist' ? (
            savedItems.length === 0 ? (
              <div className="border border-white/10 rounded-xl p-8 text-center bg-[#171E2A]">
                <p className="font-display text-lg font-bold text-white">
                  Your bucketlist is empty
                </p>
                <p className="mt-1.5 text-xs text-[#A2ACBD] leading-relaxed">
                  Save rafting, bungee jumping, paragliding, or wildlife safaris from
                  bookmybucketlist to track and book them anytime.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToAdventures();
                  }}
                  className="mt-4 px-4 py-2 bg-[#14B8A6] text-[#042321] text-xs font-semibold rounded-lg hover:bg-[#2DD4BF] cursor-pointer"
                >
                  Explore Adventures
                </button>
              </div>
            ) : (
              savedItems.map((item) => {
                const activity = ADVENTURE_ACTIVITIES.find((a) => a.id === item.activityId);
                if (!activity) return null;
                return (
                  <div
                    key={item.activityId}
                    className="border border-white/10 rounded-xl p-4 bg-[#171E2A] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleCompleted(item.activityId)}
                        className="flex items-start gap-3 text-left cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                            item.completed
                              ? 'bg-[#14B8A6] border-[#14B8A6] text-[#042321]'
                              : 'border-white/25 bg-[#121720]'
                          }`}
                        >
                          {item.completed && <Check size={13} />}
                        </span>
                        <div>
                          <p
                            className={`text-sm font-semibold ${
                              item.completed ? 'line-through text-[#7E899B]' : 'text-white'
                            }`}
                          >
                            {activity.title}
                          </p>
                          <p className="text-xs text-[#A2ACBD] mt-0.5 tabular-nums">
                            {activity.location} · From ₹
                            {activity.basePriceInr.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveSaved(item.activityId)}
                        aria-label={`Remove ${activity.title}`}
                        className="text-[#8A95A8] hover:text-[#FCA5A5] p-1 cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <span className="text-[11px] text-[#A2ACBD]">
                        {item.completed ? 'Checked off bucketlist' : 'Ready to book'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onBookActivity(activity);
                        }}
                        className="px-3.5 py-1.5 bg-[#14B8A6] text-[#042321] text-xs font-semibold rounded-lg hover:bg-[#2DD4BF] cursor-pointer"
                      >
                        Book Slot
                      </button>
                    </div>
                  </div>
                );
              })
            )
          ) : bookings.length === 0 ? (
            <div className="border border-white/10 rounded-xl p-8 text-center bg-[#171E2A]">
              <p className="font-display text-lg font-bold text-white">
                No passes booked yet
              </p>
              <p className="mt-1.5 text-xs text-[#A2ACBD] leading-relaxed">
                Reserve a NomadMate Club departure or book a BookMyBucketlist adventure to view your
                confirmed e-passes here.
              </p>
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.id}
                className="border border-white/10 rounded-xl p-4 bg-[#171E2A] space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        b.kind === 'club-trip' ? 'text-[#FF7B5C]' : 'text-[#2DD4BF]'
                      }`}
                    >
                      {b.id} · {b.kind === 'club-trip' ? 'NomadMate Club' : 'bookmybucketlist'}
                    </p>
                    <h3 className="text-sm font-bold text-white mt-0.5">{b.title}</h3>
                    <p className="text-xs text-[#A2ACBD]">{b.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCancelBooking(b.id)}
                    className="text-xs text-[#8A95A8] hover:text-[#FCA5A5] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-2 text-xs tabular-nums">
                  <div>
                    <span className="text-[#A2ACBD]">Date: </span>
                    <span className="font-medium text-white">
                      {b.date}
                      {b.timeSlot ? ` · ${b.timeSlot}` : ''}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#A2ACBD]">Guests: </span>
                    <span className="font-medium text-white">{b.participants}</span>
                  </div>
                  {b.packageName && (
                    <div className="col-span-2 text-[#A2ACBD]">
                      Package: <span className="text-white font-medium">{b.packageName}</span>
                    </div>
                  )}
                  <div className="col-span-2 flex justify-between items-center pt-1">
                    <span className="text-[#A2ACBD]">Booked by {b.travelerName}</span>
                    <span className="font-display text-base font-bold text-white">
                      ₹{b.totalInr.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
