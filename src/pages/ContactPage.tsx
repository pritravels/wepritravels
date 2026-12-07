import { useEffect, useState, type FormEvent } from 'react';
import { Clock, Mail, Map as MapIcon, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import {
  buildEmailUrl,
  buildWhatsAppUrl,
  CONTACT_INFO,
  DESTINATIONS,
  type SearchFilterState,
} from '../data/priTravelsData';

interface ContactPageProps {
  searchState: SearchFilterState;
  prefillTopic?: string;
}

export function ContactPage({ searchState, prefillTopic }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDate, setTravelDate] = useState(searchState.travelDate);
  const [travellers, setTravellers] = useState(searchState.travellers || '2');
  const [selectedPlaces, setSelectedPlaces] = useState<string[]>(
    searchState.destination ? [searchState.destination] : ['galle', 'ella']
  );
  const [message, setMessage] = useState(prefillTopic || '');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillTopic) {
      setMessage(prefillTopic);
      setSubmitted(false);
    }
  }, [prefillTopic]);

  const togglePlace = (id: string) => {
    setSelectedPlaces((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setSubmitted(false);
  };

  const selectedNames = DESTINATIONS.filter((d) => selectedPlaces.includes(d.id)).map((d) => d.name);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-deep-ocean-blue text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4">
          <span className="font-label text-[12px] font-semibold text-sunset-gold uppercase tracking-wider">
            Plan Your Journey
          </span>
          <h1 className="font-display text-[34px] lg:text-[48px] leading-[42px] lg:leading-[56px] font-bold text-balance">
            Contact PRI Travels in Ambalangoda
          </h1>
          <p className="font-body text-[16px] lg:text-[18px] leading-[28px] text-sand-50 max-w-2xl">
            Speak directly with our Sri Lankan travel team for custom multi-day itineraries, airport transfers, and private chauffeur bookings.
          </p>
        </div>
      </section>

      <section className="bg-warm-sand py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-light-surface rounded-2xl p-6 border border-light-outline-variant flex flex-col gap-5">
              <h2 className="font-headline text-[24px] font-bold text-light-primary">
                Direct Contact Details
              </h2>

              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-primary">Office Location</p>
                  <p className="font-body text-[15px] text-light-on-surface-variant">
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-primary">
                    Phone &amp; WhatsApp
                  </p>
                  <p className="font-body text-[15px] text-light-on-surface-variant tabular-nums">
                    {CONTACT_INFO.phoneDisplay} ({CONTACT_INFO.whatsappDisplay})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-primary">
                    Official Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-body text-[15px] text-light-secondary hover:underline break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-primary">
                    Response Hours
                  </p>
                  <p className="font-body text-[14px] text-light-on-surface-variant">
                    {CONTACT_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl('Hello PRI Travels, I would like to plan a custom Sri Lanka itinerary.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-white px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={buildEmailUrl('Sri Lanka Trip Enquiry — PRI Travels', 'Hello PRI Travels,\n\nI would like to enquire about travelling in Sri Lanka.')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-light-primary text-light-primary px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
                <a
                  href={CONTACT_INFO.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-light-primary text-light-primary px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-light-primary-container border border-light-outline-variant p-6 flex items-start gap-4">
              <MapIcon className="w-8 h-8 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-title text-[16px] font-semibold text-light-primary">
                  Ambalangoda, Galle District
                </h3>
                <p className="font-body text-[13px] leading-[20px] text-light-on-primary-container mt-1">
                  Located along the Southern Province Coastal Highway—an easy base for Galle Dutch Fort, Bentota, Hikkaduwa, and Colombo airport pickups.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-light-surface rounded-2xl p-6 sm:p-8 border border-light-outline-variant shadow-sm flex flex-col gap-5"
            >
              <h2 className="font-headline text-[26px] font-bold text-light-primary">
                Request Your Bespoke Trip Plan
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-primary">Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-primary">Email</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-primary">
                    Phone / WhatsApp
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 74 380 2818"
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-primary">
                    Preferred Date
                  </span>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-primary">
                    Travellers
                  </span>
                  <select
                    value={travellers}
                    onChange={(e) => setTravellers(e.target.value)}
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface"
                  >
                    <option value="2">2 Travellers</option>
                    <option value="1">1 Solo Traveller</option>
                    <option value="4">4 Travellers (Family)</option>
                    <option value="6">6+ Group</option>
                  </select>
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] font-semibold text-light-primary">
                  Destinations You&apos;d Like to Include
                </span>
                <div className="flex flex-wrap gap-2">
                  {DESTINATIONS.map((dest) => {
                    const active = selectedPlaces.includes(dest.id);
                    return (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => togglePlace(dest.id)}
                        className={`px-3.5 py-1.5 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-light-secondary text-white'
                            : 'bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-primary-container'
                        }`}
                      >
                        {dest.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-primary">
                  Trip Notes &amp; Preferences
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Share how many days you plan to visit Sri Lanka, airport arrival time, or hotel style..."
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface"
                />
              </label>

              <button
                type="submit"
                className="w-fit inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-white px-8 py-3 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                <span>Prepare Trip Enquiry</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>

              {submitted && (
                <div className="rounded-xl bg-emerald-50 border border-light-secondary/30 p-4 flex flex-col gap-3">
                  <p className="font-body text-[14px] text-emerald-700 font-medium">
                    Thank you, {name}! Your custom Sri Lanka enquiry is ready. Send it directly via WhatsApp or Email ({CONTACT_INFO.email}), or call {CONTACT_INFO.phoneDisplay}.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello PRI Travels! Name: ${name} (${email}${phone ? `, ${phone}` : ''}). Travellers: ${travellers}${travelDate ? `, Start: ${travelDate}` : ''}${selectedNames.length ? `, Places: ${selectedNames.join(', ')}` : ''}. Message: ${message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-5 py-2.5 font-label text-[13px] font-semibold hover:bg-emerald-700"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Enquiry via WhatsApp</span>
                    </a>
                    <a
                      href={buildEmailUrl(
                        `Sri Lanka Trip Enquiry from ${name}`,
                        `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nTravellers: ${travellers}\nPreferred Date: ${travelDate || 'Flexible'}\nDestinations: ${selectedNames.join(', ') || 'Open to recommendations'}\n\nMessage:\n${message}`
                      )}
                      className="w-fit inline-flex items-center gap-2 rounded-full border border-light-primary text-light-primary bg-light-surface px-5 py-2.5 font-label text-[13px] font-semibold hover:bg-light-primary-container"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
