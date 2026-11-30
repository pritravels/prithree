import React, { useEffect, useState } from 'react';
import { CurrencyCode, TripInquiryPrefill } from '../types/travel';

interface TripPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill: TripInquiryPrefill | null;
  currency: CurrencyCode;
}

export const TripPlannerModal: React.FC<TripPlannerModalProps> = ({
  isOpen,
  onClose,
  prefill,
  currency,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelWindow, setTravelWindow] = useState('Flexible (2026)');
  const [days, setDays] = useState(10);
  const [guests, setGuests] = useState('2 Adults (Private SUV)');
  const [rhythm, setRhythm] = useState('Scenic & Relaxed');
  const [stayTier, setStayTier] = useState('Boutique Heritage & Tea Bungalows');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedRef(null);
    setErrorMsg('');
    if (prefill?.days) setDays(prefill.days);
    if (prefill?.dates) setTravelWindow(prefill.dates);
    if (prefill?.guests) setGuests(prefill.guests);
    if (prefill?.rhythm) setRhythm(prefill.rhythm);
    if (prefill?.tourTitle) {
      setNotes(`Interested in: ${prefill.tourTitle}.`);
    } else if (prefill?.experience) {
      setNotes(`Focus on: ${prefill.experience}.`);
    } else if (prefill?.region && prefill.region !== 'all') {
      setNotes(`Preferred region: ${prefill.region}.`);
    }
  }, [isOpen, prefill]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name so our designer can address you.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setErrorMsg('Please provide a valid email address for your bespoke proposal.');
      return;
    }
    setErrorMsg('');
    const ref = `PRI-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(ref);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest text-on-surface rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-primary text-surface-bright px-6 md:px-8 py-6 flex items-center justify-between gap-4 shrink-0">
          <div>
            <span className="font-label-sm uppercase tracking-widest text-primary-fixed-dim block mb-1">
              Bespoke Concierge Desk
            </span>
            <h3 className="font-headline-md text-headline-md leading-tight">
              {submittedRef
                ? 'Your Ceylon Proposal Request Is Confirmed'
                : 'Design Your Custom Sri Lankan Journey'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trip planner modal"
            className="w-10 h-10 rounded-full bg-primary-container text-surface-bright flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Body */}
        {submittedRef ? (
          <div className="p-6 md:p-8 overflow-y-auto space-y-6">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-secondary-container/40 border border-secondary/20">
              <span className="material-symbols-outlined text-secondary text-3xl shrink-0">
                task_alt
              </span>
              <div>
                <h4 className="font-headline-sm text-primary mb-1">
                  Thank you, {fullName}
                </h4>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  Reference <strong className="text-primary tabular-nums">{submittedRef}</strong>{' '}
                  has been assigned to our Colombo &amp; Galle travel architects.
                  Expect your custom day-by-day route and curated villa shortlist
                  at <strong>{email}</strong> within 24 hours (quotes in{' '}
                  <strong>{currency}</strong>).
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-sm">
              <div>
                <span className="font-label-sm uppercase tracking-wider text-on-surface-variant block">
                  Duration &amp; Rhythm
                </span>
                <span className="font-semibold text-primary tabular-nums">
                  {days} Days · {rhythm}
                </span>
              </div>
              <div>
                <span className="font-label-sm uppercase tracking-wider text-on-surface-variant block">
                  Travelers &amp; Vehicle
                </span>
                <span className="font-semibold text-primary">{guests}</span>
              </div>
              <div>
                <span className="font-label-sm uppercase tracking-wider text-on-surface-variant block">
                  Travel Window
                </span>
                <span className="font-semibold text-primary">{travelWindow}</span>
              </div>
              <div>
                <span className="font-label-sm uppercase tracking-wider text-on-surface-variant block">
                  Accommodation Style
                </span>
                <span className="font-semibold text-primary">{stayTier}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href={`https://wa.me/94743802818?text=${encodeURIComponent(
                  `Hello PRI Travels! I just submitted inquiry ${submittedRef} for a ${days}-day ${rhythm} journey (${travelWindow}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-on-secondary font-label-md font-bold hover:bg-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  chat
                </span>
                <span>Fast-Track on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-full bg-primary text-surface-bright font-label-md font-bold cursor-pointer hover:bg-primary-container"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-8 overflow-y-auto space-y-5"
          >
            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-error-container text-on-error-container font-body-sm flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">
                  error
                </span>
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="planner-name"
                  className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="planner-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Elena Rostova"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-on-surface focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="planner-email"
                  className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="planner-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-on-surface focus:outline-none focus:border-secondary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="planner-phone"
                  className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  WhatsApp / Phone
                </label>
                <input
                  id="planner-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+41 79 123 4567"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-on-surface focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="planner-window"
                  className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  Travel Window
                </label>
                <input
                  id="planner-window"
                  type="text"
                  value={travelWindow}
                  onChange={(e) => setTravelWindow(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-on-surface focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="planner-days"
                  className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  Days ({days})
                </label>
                <input
                  id="planner-days"
                  type="number"
                  min={3}
                  max={30}
                  value={days}
                  onChange={(e) => setDays(Math.max(3, Number(e.target.value)))}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-on-surface focus:outline-none focus:border-secondary tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="planner-guests"
                  className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  Party &amp; Fleet Preference
                </label>
                <select
                  id="planner-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-on-surface focus:outline-none focus:border-secondary"
                >
                  <option value="2 Adults (Private SUV)">
                    2 Adults (Private SUV)
                  </option>
                  <option value="Solo Traveler (Chauffeur)">
                    Solo Traveler (Chauffeur)
                  </option>
                  <option value="Family (Luxury Van, 4+)">
                    Family (Luxury Van, 4+)
                  </option>
                  <option value="Private Party (6-12 Pax)">
                    Private Party (6-12 Pax)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="planner-stays"
                  className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  Accommodation Style
                </label>
                <select
                  id="planner-stays"
                  value={stayTier}
                  onChange={(e) => setStayTier(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-on-surface focus:outline-none focus:border-secondary"
                >
                  <option value="Boutique Heritage & Tea Bungalows">
                    Boutique Heritage &amp; Tea Bungalows
                  </option>
                  <option value="5-Star Luxury & Private Pool Villas">
                    5-Star Luxury &amp; Private Pool Villas
                  </option>
                  <option value="Luxury Safari Tented Camps & Coast">
                    Luxury Safari Tented Camps &amp; Coast
                  </option>
                  <option value="Handpicked 4-Star Comfort">
                    Handpicked 4-Star Comfort
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="planner-rhythm"
                className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
              >
                Preferred Rhythm
              </label>
              <select
                id="planner-rhythm"
                value={rhythm}
                onChange={(e) => setRhythm(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-on-surface focus:outline-none focus:border-secondary"
              >
                <option value="Scenic & Relaxed">Scenic &amp; Relaxed</option>
                <option value="Wild & Safari">Wild &amp; Safari</option>
                <option value="Culture & Forts">Culture &amp; Forts</option>
                <option value="Beach Sanctuary">Beach Sanctuary</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="planner-notes"
                className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
              >
                Destinations, Occasion or Special Requests
              </label>
              <textarea
                id="planner-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about must-see highlights, anniversary celebrations, dietary preferences, or train seat requests..."
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-on-surface focus:outline-none focus:border-secondary resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-surface-container">
              <span className="text-body-sm text-on-surface-variant">
                Zero obligation · Proposal in {currency} within 24 hours
              </span>
              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg font-bold shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Submit Custom Request</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
