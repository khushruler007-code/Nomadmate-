import { useState } from 'react';
import { Check, X } from 'lucide-react';

interface HostTripModalProps {
  open: boolean;
  onClose: () => void;
}

export function HostTripModal({ open, onClose }: HostTripModalProps) {
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [concept, setConcept] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !handle.trim() || !destination.trim()) {
      setError('Please enter your name, social handle, and proposed destination.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Apply to host a NomadMate trip"
    >
      <div className="bg-[#121720] text-[#F5F7FA] rounded-2xl max-w-lg w-full border border-white/15 overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#FF7B5C]">NomadMate Creator Program</p>
            <h2 className="font-display text-xl font-bold text-white">
              Host a Community Expedition
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#FF5A36]/20 text-[#FF7B5C] flex items-center justify-center">
                <Check size={20} />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Proposal Received
              </h3>
              <p className="text-sm text-[#B4BECE] leading-relaxed">
                Thanks, <strong className="text-white">{name}</strong>. Our route operations team
                will review your <strong className="text-white">{destination}</strong> concept and
                reach out at {email} within 48 hours.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-2.5 bg-[#FF5A36] text-white text-xs font-semibold rounded-lg hover:bg-[#FF7050] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <p className="text-sm text-[#B4BECE] leading-relaxed">
                Tell us where you want to lead 10–14 people. We handle stays, local guides, permits,
                and traveler checkout.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#E2E8F0] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Kabir Mehta"
                    className="w-full px-3.5 py-2 bg-[#171E2A] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#FF5A36]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#E2E8F0] mb-1">
                    Instagram / YouTube
                  </label>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@handle"
                    className="w-full px-3.5 py-2 bg-[#171E2A] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#FF5A36]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#E2E8F0] mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-3.5 py-2 bg-[#171E2A] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#FF5A36]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#E2E8F0] mb-1">
                    Destination Idea
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Georgia, Spiti, Sri Lanka..."
                    className="w-full px-3.5 py-2 bg-[#171E2A] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#FF5A36]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#E2E8F0] mb-1">
                  Trip Theme &amp; Concept
                </label>
                <textarea
                  rows={3}
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  placeholder="Share the vibe—photography, surfing, pottery, trail running, food..."
                  className="w-full px-3.5 py-2 bg-[#171E2A] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#6E7A8D] focus:outline-none focus:border-[#FF5A36]"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-[#FCA5A5]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-[#FF5A36] text-white text-sm font-semibold rounded-lg hover:bg-[#FF7050] cursor-pointer"
              >
                Submit Host Proposal
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
