import { useState } from 'react';
import { Bookmark, Check, Clock, MapPin, ShieldCheck, Star, X } from 'lucide-react';
import { AdventureActivity, BookingRecord } from '../types/travel';
import { AdventureFieldPlate, ResilientImage } from './AdventurePlates';

interface AdventureBookingModalProps {
  activity: AdventureActivity;
  initialDate?: string;
  initialGuests?: number;
  isSaved: boolean;
  onToggleSave: (activityId: string) => void;
  onClose: () => void;
  onConfirmBooking: (booking: BookingRecord) => void;
  onOpenBookingsDrawer: () => void;
}

export function AdventureBookingModal({
  activity,
  initialDate,
  initialGuests = 2,
  isSaved,
  onToggleSave,
  onClose,
  onConfirmBooking,
  onOpenBookingsDrawer
}: AdventureBookingModalProps) {
  const [selectedPkgId, setSelectedPkgId] = useState(activity.packages[0].id);
  const [selectedSlot, setSelectedSlot] = useState(activity.timeSlots[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [date, setDate] = useState(() => {
    if (initialDate) return initialDate;
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  });
  const [participants, setParticipants] = useState(initialGuests);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const selectedPkg =
    activity.packages.find((p) => p.id === selectedPkgId) ?? activity.packages[0];

  const addonsTotalPerPerson = activity.addons
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.priceInr, 0);

  const totalInr = (selectedPkg.priceInr + addonsTotalPerPerson) * participants;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError('Please select a preferred activity date.');
      return;
    }
    if (!name.trim()) {
      setError('Please enter the lead participant name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address for your pass.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setError('');
    const id = `BMBL-${Math.floor(1000 + Math.random() * 9000)}`;
    const addonLabels = activity.addons
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.label);

    const record: BookingRecord = {
      id,
      kind: 'bucketlist',
      title: activity.title,
      subtitle: activity.operatorName,
      location: `${activity.location}, ${activity.state}`,
      date,
      timeSlot: selectedSlot,
      participants,
      packageName: selectedPkg.name,
      addons: addonLabels,
      totalInr,
      travelerName: name.trim(),
      travelerEmail: email.trim(),
      travelerPhone: phone.trim(),
      createdAt: new Date().toISOString()
    };

    onConfirmBooking(record);
    setConfirmedId(id);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={activity.title}
    >
      <div className="bg-[#121720] text-[#F5F7FA] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/15">
        <div className="sticky top-0 z-10 bg-[#121720]/95 backdrop-blur-sm border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#2DD4BF]">
              bookmybucketlist by nomadmate · {activity.category}
            </p>
            <h2 className="font-display text-xl font-bold text-white truncate">
              {activity.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(activity.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                isSaved
                  ? 'border-[#14B8A6] bg-[#0F2727] text-[#2DD4BF]'
                  : 'border-white/15 text-[#B4BECE] hover:text-white'
              }`}
            >
              {isSaved ? <Check size={14} /> : <Bookmark size={14} />}
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close adventure booking"
              className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: PDP Info, Safety & Packages */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#1A212E] border border-white/10">
              {activity.imageUrl ? (
                <ResilientImage
                  src={activity.imageUrl}
                  alt={activity.title}
                  fallbackKind={activity.plateKind}
                  fallbackLocation={activity.location}
                  fallbackMeta={activity.elevationOrStretch}
                  fallbackCoords={activity.coordinates}
                  className="w-full h-full object-cover"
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

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A2ACBD] pb-4 border-b border-white/10 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#2DD4BF]" />
                {activity.location}, {activity.state}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-[#2DD4BF]" />
                {activity.duration}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-white">
                <Star size={14} className="fill-[#FBBF24] text-[#FBBF24]" />
                {activity.rating.toFixed(2)} ({activity.reviewCount} reviews)
              </span>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Experience Overview
              </h3>
              <p className="mt-2 text-sm text-[#B4BECE] leading-relaxed">{activity.overview}</p>
              <p className="mt-3 text-xs text-[#A2ACBD] tabular-nums">
                <strong className="text-white">Eligibility:</strong> Minimum age {activity.minAge}{' '}
                years · Weight range {activity.weightRange} · {activity.difficulty}
              </p>
            </div>

            {/* Package / Variant Selector */}
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-3">
                Select Stretch / Package
              </h3>
              <div className="space-y-2.5">
                {activity.packages.map((pkg) => {
                  const active = pkg.id === selectedPkgId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                        active
                          ? 'border-[#14B8A6] bg-[#0F2727]'
                          : 'border-white/10 bg-[#171E2A] hover:border-white/25'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{pkg.name}</p>
                        <p className="text-xs text-[#A2ACBD] mt-0.5">{pkg.detail}</p>
                      </div>
                      <p className="font-display text-base font-bold text-white tabular-nums shrink-0">
                        ₹{pkg.priceInr.toLocaleString('en-IN')}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Safety & Operator Audit Box */}
            <div className="border border-white/10 rounded-xl p-4 bg-[#171E2A] space-y-2.5">
              <div className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-[#2DD4BF]" />
                <h4 className="text-sm font-semibold text-white">
                  Safety Protocols · {activity.operatorName}
                </h4>
              </div>
              <ul className="space-y-1.5">
                {activity.safetyProtocols.map((protocol) => (
                  <li key={protocol} className="flex items-start gap-2 text-xs text-[#B4BECE]">
                    <Check size={13} className="text-[#2DD4BF] mt-0.5 shrink-0" />
                    <span>{protocol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Instant Checkout */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 border border-white/15 rounded-2xl p-6 bg-[#171E2A]">
              {confirmedId ? (
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-[#14B8A6]/20 text-[#2DD4BF] flex items-center justify-center">
                    <Check size={20} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Adventure Pass Issued
                  </h3>
                  <p className="text-sm text-[#B4BECE] leading-relaxed">
                    Your <strong className="text-white">bookmybucketlist</strong> slot is locked
                    with reference{' '}
                    <span className="font-mono font-semibold text-white">{confirmedId}</span>.
                    Operator meetup coordinates have been sent to {email}.
                  </p>
                  <div className="border border-white/10 rounded-xl p-4 bg-[#121720] text-xs space-y-1.5 tabular-nums">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#A2ACBD]">Package</span>
                      <span className="font-semibold text-white text-right">
                        {selectedPkg.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A2ACBD]">Date &amp; Slot</span>
                      <span className="font-semibold text-white">
                        {date} · {selectedSlot}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A2ACBD]">Participants</span>
                      <span className="font-semibold text-white">{participants}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-white/10">
                      <span className="text-[#A2ACBD]">Total Paid</span>
                      <span className="font-bold text-white">
                        ₹{totalInr.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenBookingsDrawer();
                      }}
                      className="w-full py-2.5 bg-[#14B8A6] text-[#042321] text-xs font-semibold rounded-lg hover:bg-[#2DD4BF] cursor-pointer"
                    >
                      View Pass in My Bucketlist
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full py-2.5 border border-white/15 text-white text-xs font-semibold rounded-lg hover:bg-white/10 cursor-pointer"
                    >
                      Browse More Adventures
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#A2ACBD]">{selectedPkg.name}</p>
                      <p className="font-display text-3xl font-bold text-white tabular-nums">
                        ₹{selectedPkg.priceInr.toLocaleString('en-IN')}
                        <span className="font-sans text-xs font-normal text-[#A2ACBD]">
                          {' '}
                          / person
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Date & Participants */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#E2E8F0] mb-1">
                        Activity Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3 py-2 bg-[#121720] border border-white/15 rounded-lg text-xs text-white tabular-nums focus:outline-none focus:border-[#14B8A6]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#E2E8F0] mb-1">
                        Participants
                      </label>
                      <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#121720] border border-white/15 rounded-lg">
                        <button
                          type="button"
                          onClick={() => setParticipants((p) => Math.max(1, p - 1))}
                          className="w-6 h-6 rounded border border-white/15 text-xs font-semibold text-white cursor-pointer"
                        >
                          −
                        </button>
                        <span className="text-xs font-semibold tabular-nums text-white">
                          {participants}
                        </span>
                        <button
                          type="button"
                          onClick={() => setParticipants((p) => Math.min(12, p + 1))}
                          className="w-6 h-6 rounded border border-white/15 text-xs font-semibold text-white cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <label className="block text-xs font-medium text-[#E2E8F0] mb-1.5">
                      Choose Launch Slot
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {activity.timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                            selectedSlot === slot
                              ? 'border-[#14B8A6] bg-[#14B8A6] text-[#042321]'
                              : 'border-white/15 bg-[#121720] text-[#E2E8F0] hover:border-[#14B8A6]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional Add-ons */}
                  {activity.addons.length > 0 && (
                    <div>
                      <label className="block text-xs font-medium text-[#E2E8F0] mb-1.5">
                        Optional Add-Ons (Per Person)
                      </label>
                      <div className="space-y-2">
                        {activity.addons.map((addon) => {
                          const checked = selectedAddons.includes(addon.id);
                          return (
                            <label
                              key={addon.id}
                              className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-white/10 bg-[#121720] cursor-pointer text-xs"
                            >
                              <span className="flex items-center gap-2 text-[#E2E8F0]">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleAddon(addon.id)}
                                  className="accent-[#14B8A6]"
                                />
                                {addon.label}
                              </span>
                              <span className="font-semibold tabular-nums text-white">
                                +₹{addon.priceInr}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Lead Participant Details */}
                  <div className="space-y-2.5 pt-2 border-t border-white/10">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Lead Participant Full Name"
                      aria-label="Lead Participant Full Name"
                      className="w-full px-3.5 py-2.5 bg-[#121720] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#14B8A6]"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email for instant e-pass"
                      aria-label="Email for instant e-pass"
                      className="w-full px-3.5 py-2.5 bg-[#121720] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#14B8A6]"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="WhatsApp / Mobile Number"
                      aria-label="WhatsApp or Mobile Number"
                      className="w-full px-3.5 py-2.5 bg-[#121720] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#14B8A6]"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-[#FCA5A5]" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-sm font-medium text-[#A2ACBD]">Total Amount</span>
                    <span className="font-display text-2xl font-bold text-white tabular-nums">
                      ₹{totalInr.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#14B8A6] text-[#042321] text-sm font-semibold rounded-lg hover:bg-[#2DD4BF] transition-colors cursor-pointer"
                  >
                    Confirm &amp; Issue Pass
                  </button>
                  <p className="text-[11px] text-[#A2ACBD] text-center">
                    100% weather cancellation refund · Instant operator confirmation.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
