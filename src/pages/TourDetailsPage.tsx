import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Users,
  XCircle,
} from 'lucide-react';
import {
  buildEmailUrl,
  buildWhatsAppUrl,
  CONTACT_INFO,
  TOUR_PACKAGES,
  type PageRoute,
  type SearchFilterState,
} from '../data/priTravelsData';
import { ResilientImage } from '../components/ResilientImage';

interface TourDetailsPageProps {
  slug?: string;
  searchState: SearchFilterState;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export function TourDetailsPage({ slug, searchState, onNavigate }: TourDetailsPageProps) {
  const pkg = TOUR_PACKAGES.find((p) => p.slug === slug) || TOUR_PACKAGES[0];

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [travelDate, setTravelDate] = useState(searchState.travelDate);
  const [travellers, setTravellers] = useState(searchState.travellers || '2');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative bg-deep-ocean-blue text-white">
        <div className="relative min-h-[340px] lg:min-h-[420px] flex items-end">
          <ResilientImage
            src={pkg.image}
            alt={pkg.alt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean-blue via-deep-ocean-blue/70 to-deep-ocean-blue/40" />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-12 flex flex-col gap-4">
            <button
              type="button"
              onClick={() => onNavigate('packages')}
              className="w-fit inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-sunset-gold hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Tour Packages</span>
            </button>

            <div className="flex flex-wrap items-center gap-3 text-[13px] font-label font-semibold text-sand-50">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-light-tertiary text-light-on-tertiary px-3 py-1 tabular-nums">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {pkg.durationLabel}
              </span>
              <span>{pkg.category} Tour</span>
              <span aria-hidden="true">·</span>
              <span>Private Chauffeur-Guided</span>
            </div>

            <h1 className="font-display text-[32px] lg:text-[48px] leading-[40px] lg:leading-[56px] font-bold text-white">
              {pkg.title}
            </h1>
            <p className="font-body text-[16px] lg:text-[18px] leading-[28px] text-sand-50 max-w-2xl">
              {pkg.overview}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-light-surface py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 7 columns: Itinerary & Details */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div className="bg-warm-sand rounded-2xl p-6 border border-light-outline-variant">
              <h2 className="font-headline text-[24px] font-semibold text-light-primary mb-4">
                Journey Highlights
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-[14px] text-light-on-surface-warm">
                    <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <h2 className="font-headline text-[28px] font-bold text-light-primary">
                Day-by-Day Itinerary
              </h2>
              <div className="flex flex-col gap-4">
                {pkg.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="rounded-2xl border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col sm:flex-row gap-4"
                  >
                    <div className="shrink-0">
                      <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-deep-ocean-blue text-white font-label text-[12px] font-semibold tabular-nums">
                        Day {day.day}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-[20px] font-semibold text-light-primary">
                        {day.title}
                      </h3>
                      <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                        {day.summary}
                      </p>
                      <p className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-light-secondary mt-1">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Overnight: {day.overnight}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-light-outline-variant p-6 bg-light-surface">
                <h3 className="font-headline text-[20px] font-semibold text-light-primary mb-3">
                  What&apos;s Included
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 font-body text-[14px] text-light-on-surface-variant">
                      <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-light-outline-variant p-6 bg-light-surface">
                <h3 className="font-headline text-[20px] font-semibold text-light-primary mb-3">
                  Not Included
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2 font-body text-[14px] text-light-on-surface-variant">
                      <XCircle className="w-4 h-4 text-light-outline shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right 5 columns: Booking / Customisation Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-warm-sand rounded-2xl p-6 sm:p-8 border border-light-outline-variant shadow-sm flex flex-col gap-5">
              <div>
                <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                  Private Custom Quote
                </span>
                <h2 className="font-headline text-[24px] font-bold text-light-primary mt-1">
                  Enquire About {pkg.title}
                </h2>
                <p className="font-body text-[14px] text-light-on-surface-warm mt-1">
                  Tailored pricing based on your group size, hotel tier, and travel season.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-primary">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-primary">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => {
                      setGuestEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-[12px] font-semibold text-light-primary">
                      Arrival Date
                    </span>
                    <div className="relative flex items-center">
                      <Calendar className="w-4 h-4 absolute left-3 text-light-secondary pointer-events-none" aria-hidden="true" />
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-9 pr-3 py-2.5 font-body text-[14px] text-light-on-surface"
                      />
                    </div>
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-[12px] font-semibold text-light-primary">
                      Travellers
                    </span>
                    <div className="relative flex items-center">
                      <Users className="w-4 h-4 absolute left-3 text-light-secondary pointer-events-none" aria-hidden="true" />
                      <select
                        value={travellers}
                        onChange={(e) => setTravellers(e.target.value)}
                        className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-9 pr-3 py-2.5 font-body text-[14px] text-light-on-surface"
                      >
                        <option value="2">2 Travellers</option>
                        <option value="1">1 Solo</option>
                        <option value="4">4 Family</option>
                        <option value="6">6+ Group</option>
                      </select>
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-primary">
                    Custom Requests (Optional)
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Hotel preferences, extra nights, or special stops..."
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-white px-6 py-3 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  <span>Request Tour Quote</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>

              {submitted && (
                <div className="rounded-xl bg-light-surface border border-light-secondary/40 p-4 flex flex-col gap-2">
                  <p className="font-body text-[13px] text-emerald-700 font-medium">
                    Quote request prepared for {pkg.title}. Send it instantly via WhatsApp or Email ({CONTACT_INFO.email}), or call {CONTACT_INFO.phoneDisplay}.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello PRI Travels! Name: ${guestName} (${guestEmail}). I'd like a quote for ${pkg.title} (${pkg.durationLabel}) for ${travellers} travellers${travelDate ? ` starting ${travelDate}` : ''}.${notes ? ` Notes: ${notes}` : ''}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-4 py-2 font-label text-[13px] font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={buildEmailUrl(
                        `Tour Quote Enquiry: ${pkg.title} (${pkg.durationLabel})`,
                        `Name: ${guestName}\nEmail: ${guestEmail}\nTour: ${pkg.title}\nTravellers: ${travellers}\nArrival Date: ${travelDate || 'Flexible'}\n\nNotes:\n${notes || 'None'}`
                      )}
                      className="w-fit inline-flex items-center gap-2 rounded-full border border-light-primary text-light-primary px-4 py-2 font-label text-[13px] font-semibold hover:bg-light-primary-container"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-light-outline-variant flex flex-wrap gap-2">
                <a
                  href={buildWhatsAppUrl(`Hello PRI Travels, I have a question about ${pkg.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-light-primary text-light-primary px-3 py-2 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={buildEmailUrl(`Question about ${pkg.title}`, `Hello PRI Travels,\n\nI have a question regarding the ${pkg.title} package.`)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-light-primary text-light-primary px-3 py-2 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
                <a
                  href={CONTACT_INFO.telHref}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-light-primary text-light-primary px-3 py-2 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
