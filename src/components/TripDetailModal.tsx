import { useState } from 'react';
import { Calendar, Check, MapPin, Users, X } from 'lucide-react';
import { BookingRecord, ClubTrip } from '../types/travel';
import { ResilientImage } from './AdventurePlates';

interface TripDetailModalProps {
  trip: ClubTrip;
  onClose: () => void;
  onConfirmBooking: (booking: BookingRecord) => void;
  onOpenBookingsDrawer: () => void;
}

export function TripDetailModal({
  trip,
  onClose,
  onConfirmBooking,
  onOpenBookingsDrawer
}: TripDetailModalProps) {
  const [seats, setSeats] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const totalInr = seats * trip.priceInr;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setError('');
    const id = `NM-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: BookingRecord = {
      id,
      kind: 'club-trip',
      title: trip.title,
      subtitle: `Hosted by ${trip.hostName} (${trip.hostHandle})`,
      location: trip.destination,
      date: trip.dates,
      participants: seats,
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
      aria-label={trip.title}
    >
      <div className="bg-[#121720] text-[#F5F7FA] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/15">
        <div className="sticky top-0 z-10 bg-[#121720]/95 backdrop-blur-sm border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#FF7B5C]">
              {trip.region} · {trip.durationDays} Days · {trip.dates}
            </p>
            <h2 className="font-display text-xl font-bold text-white truncate">
              {trip.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trip itinerary"
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Itinerary & Inclusions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#1A212E] border border-white/10">
              <ResilientImage
                src={trip.imageUrl}
                alt={trip.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A2ACBD] pb-4 border-b border-white/10">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#FF7B5C]" />
                {trip.destination}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar size={14} className="text-[#FF7B5C]" />
                {trip.dates}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Users size={14} className="text-[#FF7B5C]" />
                {trip.spotsLeft} of {trip.groupSizeMax} spots left
              </span>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Hosted by {trip.hostName} · Verified Influencer
              </h3>
              <p className="text-xs text-[#A2ACBD] mt-0.5">
                {trip.hostRole} · {trip.hostHandle}
              </p>
              <ul className="mt-3 space-y-2">
                {trip.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#E2E8F0]">
                    <Check size={15} className="text-[#FF7B5C] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-white mb-3">
                Day-by-Day Route
              </h3>
              <div className="space-y-3">
                {trip.itinerary.map((item) => (
                  <div
                    key={item.day}
                    className="border border-white/10 rounded-xl p-3.5 bg-[#171E2A]"
                  >
                    <p className="text-xs font-mono text-[#FF7B5C] tabular-nums">
                      Day {String(item.day).padStart(2, '0')}
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">{item.title}</p>
                    <p className="text-xs text-[#B4BECE] mt-1 leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-white/10 rounded-xl p-4 bg-[#171E2A] space-y-2">
              <h4 className="text-sm font-semibold text-white">Included in Your Seat</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {trip.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2 text-xs text-[#B4BECE]">
                    <Check size={13} className="text-[#FF7B5C] mt-0.5 shrink-0" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-2 border-t border-white/10 text-xs text-[#A2ACBD]">
                <strong className="text-white">Visa &amp; Permits:</strong> {trip.visaNote}
              </p>
            </div>
          </div>

          {/* Right Column: Contiguous Reservation Module */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 border border-white/15 rounded-2xl p-6 bg-[#171E2A]">
              {confirmedId ? (
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-[#FF5A36]/20 text-[#FF7B5C] flex items-center justify-center">
                    <Check size={20} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Seat Reserved
                  </h3>
                  <p className="text-sm text-[#B4BECE] leading-relaxed">
                    Your spot for <strong className="text-white">{trip.title}</strong> is confirmed
                    under reference{' '}
                    <span className="font-mono font-semibold text-white">{confirmedId}</span>.
                  </p>
                  <div className="border border-white/10 rounded-xl p-4 bg-[#121720] text-xs space-y-1.5 tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-[#A2ACBD]">Traveler</span>
                      <span className="font-semibold text-white">{name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A2ACBD]">Seats Reserved</span>
                      <span className="font-semibold text-white">{seats}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A2ACBD]">Departure Window</span>
                      <span className="font-semibold text-white">{trip.dates}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-white/10">
                      <span className="text-[#A2ACBD]">Total Package</span>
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
                      className="w-full py-2.5 bg-[#FF5A36] text-white text-xs font-semibold rounded-lg hover:bg-[#FF7050] cursor-pointer"
                    >
                      View in My Bucketlist &amp; Passes
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full py-2.5 border border-white/15 text-white text-xs font-semibold rounded-lg hover:bg-white/10 cursor-pointer"
                    >
                      Back to Club Trips
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-xs text-[#A2ACBD]">Per person all-inclusive land package</p>
                    <p className="font-display text-3xl font-bold text-white tabular-nums mt-0.5">
                      ₹{trip.priceInr.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border border-white/10 rounded-xl px-4 py-3 bg-[#121720]">
                    <div>
                      <p className="text-xs font-semibold text-white">Crew Seats</p>
                      <p className="text-[11px] text-[#A2ACBD] tabular-nums">
                        {trip.spotsLeft} spots available
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSeats((s) => Math.max(1, s - 1))}
                        aria-label="Decrease seats"
                        className="w-8 h-8 rounded-lg border border-white/15 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                      >
                        −
                      </button>
                      <span className="text-sm font-semibold tabular-nums w-5 text-center text-white">
                        {seats}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSeats((s) => Math.min(trip.spotsLeft, s + 1))}
                        aria-label="Increase seats"
                        className="w-8 h-8 rounded-lg border border-white/15 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-[#E2E8F0] mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full px-3.5 py-2.5 bg-[#121720] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#FF5A36]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#E2E8F0] mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="aarav@example.com"
                        className="w-full px-3.5 py-2.5 bg-[#121720] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#FF5A36]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#E2E8F0] mb-1">
                        WhatsApp / Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 bg-[#121720] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#FF5A36]"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-[#FCA5A5]" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-sm">
                    <span className="font-medium text-[#A2ACBD]">Total Payable</span>
                    <span className="font-display text-xl font-bold text-white tabular-nums">
                      ₹{totalInr.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#FF5A36] text-white text-sm font-semibold rounded-lg hover:bg-[#FF7050] transition-colors cursor-pointer"
                  >
                    Reserve Seat on This Batch
                  </button>
                  <p className="text-[11px] text-[#A2ACBD] text-center">
                    Free reschedule or credit transfer up to 21 days before departure.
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
