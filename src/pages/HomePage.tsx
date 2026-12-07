import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  Camera,
  Car,
  CheckCircle2,
  Compass,
  Globe,
  Headphones,
  Home,
  Landmark,
  Mail,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Phone,
  Repeat,
  Route,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import {
  buildEmailUrl,
  buildWhatsAppUrl,
  CONTACT_INFO,
  DESTINATIONS,
  EXPERIENCES,
  GALLERY_PHOTOS,
  HOMESTAY_HIGHLIGHTS,
  HOMESTAY_LOCATIONS,
  IMAGES,
  TOUR_PACKAGES,
  type ExperienceItem,
  type PageRoute,
  type SearchFilterState,
} from '../data/priTravelsData';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { GuestStoriesSection } from '../components/GuestStoriesSection';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  searchState: SearchFilterState;
  onUpdateSearch: (next: SearchFilterState) => void;
  onNavigate: (route: PageRoute, anchorOrSlug?: string) => void;
  onEnquireHomestay: (locationName: string) => void;
}

const PROMISE_ITEMS = [
  {
    icon: Globe,
    title: 'Local Sri Lankan Travel Knowledge',
    description: 'Born and based in Ambalangoda with deep insight into every region and season.',
  },
  {
    icon: CalendarCheck,
    title: 'Personalised Tour Planning',
    description: 'Tailored pacing, boutique stays, and curated experiences matched to your group.',
  },
  {
    icon: Headphones,
    title: 'Friendly Customer Support',
    description: 'Direct WhatsApp and phone support before arrival and throughout your trip.',
  },
  {
    icon: Repeat,
    title: 'Flexible Travel Experiences',
    description: 'Adjust stops along the way so you can linger where the island captures your heart.',
  },
  {
    icon: Car,
    title: 'Reliable Transportation Arrangements',
    description: 'Clean, air-conditioned vehicles with experienced, courteous drivers.',
  },
  {
    icon: Camera,
    title: 'Memorable Travel Experiences',
    description: 'Thoughtful moments—from hidden viewpoints to authentic home-cooked meals.',
  },
];

export function HomePage({
  searchState,
  onUpdateSearch,
  onNavigate,
  onEnquireHomestay,
}: HomePageProps) {
  const [destination, setDestination] = useState(searchState.destination);
  const [travelDate, setTravelDate] = useState(searchState.travelDate);
  const [travellers, setTravellers] = useState(searchState.travellers || '2');

  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryEmail, setEnquiryEmail] = useState('');
  const [enquiryPhone, setEnquiryPhone] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onUpdateSearch({ destination, travelDate, travellers });
    onNavigate('packages');
  };

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!enquiryName.trim() || !enquiryEmail.trim() || !enquiryMessage.trim()) return;
    setFormSubmitted(true);
  };

  const galleryPreviewPhotos = GALLERY_PHOTOS.slice(0, 5);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-deep-ocean-blue">
        <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center">
          <ResilientImage
            src={IMAGES.hero}
            alt="Tropical Sri Lankan coastline with coconut palms and turquoise ocean"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-deep-ocean-blue/65" />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-20 pb-32 lg:pb-36">
            <div className="max-w-3xl flex flex-col gap-6">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-light-tertiary text-light-on-tertiary px-4 py-1.5 font-label text-[12px] font-semibold">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ambalangoda, Galle, Sri Lanka</span>
              </span>

              <h1 className="font-display text-[34px] leading-[42px] lg:text-[56px] lg:leading-[64px] font-bold tracking-tight text-white text-balance">
                DISCOVER THE MAGIC OF SRI LANKA
              </h1>

              <p className="font-body text-[17px] lg:text-[18px] leading-[28px] text-sand-50 max-w-2xl text-pretty">
                Unforgettable journeys, breathtaking destinations and authentic experiences. Let PRI Travels make your Sri Lankan adventure extraordinary.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('destinations')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3 font-label text-[14px] font-semibold shadow-sm hover:bg-emerald-700 transition-colors duration-150 cursor-pointer"
                >
                  <span>Explore Destinations</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-tertiary text-light-on-tertiary px-8 py-3.5 font-label text-[14px] font-semibold shadow-md hover:bg-gold-100 transition-colors duration-150 cursor-pointer"
                >
                  <span>Plan Your Journey</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Booking / Search Panel */}
        <div className="relative z-20 max-w-6xl mx-auto px-6 -mt-16 pb-8">
          <form
            onSubmit={handleSearchSubmit}
            className="bg-light-surface rounded-3xl shadow-xl border border-light-outline-variant p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Destination
              </span>
              <div className="relative flex items-center">
                <Compass
                  className="w-4 h-4 absolute left-3 text-light-secondary pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-10 pr-4 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                >
                  <option value="">All Sri Lanka</option>
                  <option value="galle">Galle &amp; South Coast</option>
                  <option value="madu-river">Madu River, Balapitiya</option>
                  <option value="ella">Ella &amp; Hill Country</option>
                  <option value="sigiriya">Sigiriya &amp; Cultural Triangle</option>
                  <option value="mirissa">Mirissa Beaches</option>
                  <option value="kandy">Kandy Heritage</option>
                  <option value="yala">Yala National Park</option>
                </select>
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Travel Date
              </span>
              <div className="relative flex items-center">
                <Calendar
                  className="w-4 h-4 absolute left-3 text-light-secondary pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-10 pr-4 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Number of Travellers
              </span>
              <div className="relative flex items-center">
                <Users
                  className="w-4 h-4 absolute left-3 text-light-secondary pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-10 pr-4 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                >
                  <option value="2">2 Travellers</option>
                  <option value="1">1 Solo Traveller</option>
                  <option value="4">4 Travellers (Family)</option>
                  <option value="6">6+ Group</option>
                </select>
              </div>
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3 font-label text-[14px] font-semibold shadow-sm hover:bg-emerald-700 transition-colors duration-150 cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Explore Tours</span>
            </button>
          </form>
        </div>
      </section>

      {/* Welcome Section - About PRI Travels */}
      <section className="bg-light-surface py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
              <ResilientImage
                src={IMAGES.welcome}
                alt="Scenic palm-lined coastal road near Ambalangoda and Galle in Sri Lanka"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                Welcome to PRI Travels
              </span>
              <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary text-balance">
                Your Journey, Our Passion
              </h2>
              <p className="font-body text-[16px] lg:text-[18px] leading-[28px] text-light-on-surface-variant text-pretty">
                At PRI Travels, we believe every journey should become a beautiful memory. Based in Ambalangoda, Sri Lanka, we are passionate about helping travellers discover the island&apos;s incredible beaches, cultural heritage, wildlife and natural beauty.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-light-surface-container-low">
                <Route className="w-6 h-6 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-title text-[16px] font-semibold text-light-primary">
                    Personalised Travel Experiences
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant mt-0.5">
                    Itineraries shaped around your pace, interests, and travel style.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-light-surface-container-low">
                <ShieldCheck className="w-6 h-6 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-title text-[16px] font-semibold text-light-primary">
                    Comfortable &amp; Reliable Service
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant mt-0.5">
                    Modern air-conditioned vehicles and attentive local chauffeur-guides.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-light-surface-container-low">
                <Landmark className="w-6 h-6 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-title text-[16px] font-semibold text-light-primary">
                    Discover Authentic Sri Lanka
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant mt-0.5">
                    Go beyond standard routes with genuine island hospitality and local insight.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="bg-warm-sand py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                Curated Island Highlights
              </span>
              <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
                Popular Destinations
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-warm">
                From UNESCO heritage fortresses to misty mountain railways and golden southern beaches.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('destinations')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-primary hover:text-light-secondary transition-colors duration-150 cursor-pointer self-start md:self-auto"
            >
              <span>View All Destinations</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Featured Wetland Destination: Madu River (Maduganga), Balapitiya */}
          {(() => {
            const maduRiver = DESTINATIONS.find((d) => d.id === 'madu-river');
            if (!maduRiver) return null;
            return (
              <article className="bg-light-surface rounded-2xl overflow-hidden border border-light-outline-variant shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 min-h-[260px] lg:min-h-[340px] overflow-hidden">
                  <ResilientImage
                    src={maduRiver.image}
                    alt={maduRiver.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center gap-2 font-label text-[12px] font-semibold text-light-secondary">
                      <span className="inline-flex items-center gap-1 rounded-full bg-light-tertiary text-light-on-tertiary px-3 py-1">
                        Featured Destination
                      </span>
                      <span>Balapitiya, Sri Lanka</span>
                    </div>
                    <h3 className="font-headline text-[24px] lg:text-[28px] leading-[32px] lg:leading-[36px] font-bold text-light-primary">
                      Madu River (Maduganga)
                    </h3>
                    <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                      {maduRiver.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {maduRiver.highlights.map((hl) => (
                        <div key={hl} className="flex items-center gap-2 font-body text-[13px] text-light-primary">
                          <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('destinations', maduRiver.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary text-white px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                      <span>Explore Destination</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        'Hello PRI Travels, I would like to enquire about a Madu River (Maduganga) boat safari in Balapitiya.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-light-primary text-light-primary px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
                    >
                      <span>Enquire Now</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })()}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {DESTINATIONS.filter((d) => d.id !== 'madu-river').map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onNavigate('destinations', dest.id)}
                className="group text-left bg-light-surface rounded-2xl overflow-hidden border border-light-outline-variant shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full cursor-pointer"
              >
                <div className="h-56 w-full overflow-hidden">
                  <ResilientImage
                    src={dest.image}
                    alt={dest.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                      {dest.name}
                    </h3>
                    <p className="mt-1 font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                      {dest.tagline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-secondary">
                    <span>Explore Destination</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Tour Packages */}
      <section className="bg-light-surface py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                Tailored Sri Lankan Itineraries
              </span>
              <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
                Signature Tour Packages
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                Every tour is private and customisable for couples, families, and small groups.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('packages')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-primary hover:text-light-secondary transition-colors duration-150 cursor-pointer self-start md:self-auto"
            >
              <span>Explore All Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {TOUR_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="bg-light-surface-container-lowest rounded-2xl overflow-hidden border border-light-outline-variant shadow-sm flex flex-col justify-between h-full"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden">
                    <ResilientImage src={pkg.image} alt={pkg.alt} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-light-tertiary text-light-on-tertiary px-3 py-1 font-label text-[12px] font-semibold tabular-nums">
                      {pkg.durationLabel}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-1.5">
                    <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-light-primary">
                      {pkg.title}
                    </h3>
                    <p className="font-label text-[12px] font-semibold text-light-secondary">
                      Contact for Price
                    </p>
                    <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                      {pkg.shortDescription}
                    </p>
                  </div>
                </div>

                <footer className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('tour-details', pkg.slug)}
                    className="inline-flex items-center justify-center rounded-full border border-light-primary text-light-primary px-4 py-2 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
                  >
                    View Details
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello PRI Travels, I would like to enquire about the ${pkg.title} (${pkg.durationLabel}) tour.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-light-secondary text-light-on-secondary px-4 py-2 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors duration-150"
                  >
                    Enquire Now
                  </a>
                </footer>
              </article>
            ))}

            {/* Custom Trip Card */}
            <article className="bg-deep-ocean-blue text-white rounded-2xl p-8 flex flex-col justify-between h-full shadow-md">
              <div className="flex flex-col gap-4">
                <span className="w-12 h-12 rounded-full bg-light-tertiary text-light-on-tertiary flex items-center justify-center">
                  <Sparkles className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-[28px] leading-[36px] font-semibold text-white">
                  Bespoke Sri Lanka Journey
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-sand-50">
                  Have specific dates, family needs, or hidden gems in mind? Our Ambalangoda specialists will design a custom route from scratch.
                </p>
              </div>
              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-tertiary text-light-on-tertiary px-6 py-3 font-label text-[14px] font-semibold hover:bg-gold-100 transition-colors duration-150 cursor-pointer"
                >
                  <span>Request Custom Itinerary</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose PRI Travels */}
      <section className="bg-warm-sand py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
              The PRI Travels Promise
            </span>
            <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
              Why Choose PRI Travels?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROMISE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-light-surface rounded-2xl p-6 border border-light-outline-variant shadow-sm flex items-start gap-4"
                >
                  <span className="w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-title text-[14px] font-semibold text-light-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sri Lankan Experiences */}
      <section id="experiences" className="bg-light-surface py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
              Island Moments
            </span>
            <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
              Sri Lankan Experiences
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
              Every day brings a new side of the island—from coastal mornings to misty mountain rails.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERIENCES.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => setActiveExperience(exp)}
                className="group relative h-64 rounded-2xl overflow-hidden shadow-sm text-left cursor-pointer"
              >
                <ResilientImage
                  src={exp.image}
                  alt={exp.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean-blue/90 via-deep-ocean-blue/45 to-deep-ocean-blue/25 flex flex-col justify-end p-6">
                  <span className="font-label text-[11px] font-semibold text-sunset-gold uppercase tracking-wider mb-1">
                    {exp.subtitle}
                  </span>
                  <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-white">
                    {exp.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Homestay Experiences - Ambalangoda, Sri Lanka */}
      <section id="homestays" className="bg-warm-sand py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="inline-flex w-fit items-center gap-1.5 font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Ambalangoda, Sri Lanka · Live Like a Local</span>
              </span>
              <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary text-balance">
                Homestay Experiences – Stay with a Local Family in Ambalangoda
              </h2>
              <p className="font-body text-[15px] lg:text-[16px] leading-[26px] text-light-on-surface-warm">
                Exclusively in our coastal hometown of Ambalangoda, international and local travellers can stay in a privately hosted Sri Lankan family home rather than a hotel—sharing homemade island food, learning local traditions, and enjoying affordable comfort close to southern beaches and Madu River.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {HOMESTAY_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="bg-light-surface rounded-2xl p-4 border border-light-outline-variant flex flex-col gap-1"
                  >
                    <span className="font-title text-[14px] font-semibold text-light-primary">
                      {item.title}
                    </span>
                    <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                      {item.description}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('homestays')}
                  className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-6 py-3 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  <span>Explore Homestays</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onEnquireHomestay('Ambalangoda')}
                  className="inline-flex items-center gap-2 rounded-full border border-light-primary text-light-primary bg-light-surface px-6 py-3 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <Utensils className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire About Ambalangoda Homestay</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3]">
                <ResilientImage
                  src={IMAGES.homestayFamily}
                  alt="Welcoming Sri Lankan host family greeting travellers on a traditional veranda in Ambalangoda"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3] mt-6">
                <ResilientImage
                  src={IMAGES.homestayFood}
                  alt="Homemade Sri Lankan rice and curry meal served in clay pots"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <h3 className="font-headline text-[22px] lg:text-[26px] font-semibold text-light-primary">
                What Awaits You in Ambalangoda
              </h3>
              <p className="font-body text-[13px] text-light-on-surface-warm">
                Our family homestay experience is offered exclusively in Ambalangoda, Galle District—contact PRI Travels to ask about dates and hospitality arrangements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {HOMESTAY_LOCATIONS.map((hs) => (
                <article
                  key={hs.id}
                  className="group bg-light-surface rounded-2xl overflow-hidden border border-light-outline-variant shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="h-48 w-full overflow-hidden">
                      <ResilientImage
                        src={hs.image}
                        alt={hs.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-2">
                      <span className="font-label text-[11px] font-semibold text-light-secondary uppercase tracking-wider">
                        {hs.regionLabel}
                      </span>
                      <h4 className="font-headline text-[22px] leading-[30px] font-semibold text-light-primary">
                        {hs.location}
                      </h4>
                      <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                        {hs.description}
                      </p>
                    </div>
                  </div>
                  <footer className="px-6 pb-6 pt-1 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onEnquireHomestay('Ambalangoda')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary text-white px-4 py-2 font-label text-[13px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello PRI Travels, I would like to ask about your Homestay Experience (${hs.location}) in Ambalangoda, Sri Lanka.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-light-primary text-light-primary px-4 py-2 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="bg-light-surface py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                Through Our Lens
              </span>
              <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
                Sri Lanka Gallery
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-primary hover:text-light-secondary transition-colors duration-150 cursor-pointer self-start md:self-auto"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryPreviewPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group rounded-2xl overflow-hidden relative cursor-pointer ${
                  idx === 0 ? 'col-span-2 row-span-2 h-80 md:h-auto' : 'h-44'
                }`}
              >
                <ResilientImage
                  src={photo.image}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-deep-ocean-blue/0 group-hover:bg-deep-ocean-blue/40 transition-colors duration-200 flex items-end p-4 opacity-0 group-hover:opacity-100">
                  <span className="font-label text-[13px] font-semibold text-white">
                    {photo.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Guest Reviews & Second-Touch Past Customers Gallery */}
      <GuestStoriesSection />

      {/* Full-Width Sunset CTA */}
      <section className="relative bg-deep-ocean-blue">
        <div className="relative py-20 min-h-[380px] flex items-center">
          <ResilientImage
            src={IMAGES.sunset}
            alt="Sri Lankan sunset over tropical palms and ocean"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-deep-ocean-blue/70" />
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
            <h2 className="font-display text-[28px] lg:text-[44px] leading-[36px] lg:leading-[52px] font-bold text-white text-balance">
              YOUR SRI LANKAN ADVENTURE STARTS HERE
            </h2>
            <p className="font-body text-[17px] lg:text-[18px] leading-[28px] text-sand-50 max-w-xl text-pretty">
              Let us help you create unforgettable memories across the beautiful island of Sri Lanka.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-tertiary text-light-on-tertiary px-8 py-3.5 font-label text-[14px] font-semibold shadow-lg hover:bg-gold-100 transition-colors duration-150 cursor-pointer"
            >
              <span>Plan Your Trip Today</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-warm-sand py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                Get in Touch
              </span>
              <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
                Contact PRI Travels
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-warm">
                Speak directly with our Ambalangoda travel team for custom itineraries, airport transfers, and package availability.
              </p>
            </div>

            <div className="bg-light-surface rounded-2xl p-6 border border-light-outline-variant flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-primary">Location</p>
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
                    {CONTACT_INFO.phoneDisplay}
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

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={buildWhatsAppUrl('Hello PRI Travels, I would like to enquire about a Sri Lanka trip.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors duration-150"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={buildEmailUrl('Sri Lanka Trip Enquiry — PRI Travels', 'Hello PRI Travels,\n\nI would like to enquire about travelling in Sri Lanka.')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-light-primary text-light-primary px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors duration-150"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
                <a
                  href={CONTACT_INFO.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-light-primary text-light-primary px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors duration-150"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-light-primary-container border border-light-outline-variant p-6 flex items-center gap-4">
              <MapIcon className="w-9 h-9 text-light-primary shrink-0" aria-hidden="true" />
              <div>
                <p className="font-title text-[16px] font-semibold text-light-primary">
                  Ambalangoda, Galle — Southern Sri Lanka
                </p>
                <p className="font-body text-[13px] text-light-on-primary-container">
                  Southern Province Coastal Highway · 15 mins north of Hikkaduwa &amp; 35 mins from Galle Fort
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleEnquirySubmit}
              className="bg-light-surface rounded-2xl p-6 sm:p-8 border border-light-outline-variant shadow-sm flex flex-col gap-4"
            >
              <h3 className="font-headline text-[24px] lg:text-[28px] font-semibold text-light-primary">
                Send a Trip Enquiry
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-primary">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={enquiryName}
                    onChange={(e) => {
                      setEnquiryName(e.target.value);
                      setFormSubmitted(false);
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-primary">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={enquiryEmail}
                    onChange={(e) => {
                      setEnquiryEmail(e.target.value);
                      setFormSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-primary">
                  Phone / WhatsApp
                </span>
                <input
                  type="tel"
                  value={enquiryPhone}
                  onChange={(e) => {
                    setEnquiryPhone(e.target.value);
                    setFormSubmitted(false);
                  }}
                  placeholder="+94 74 380 2818"
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-primary">
                  Message
                </span>
                <textarea
                  rows={4}
                  required
                  value={enquiryMessage}
                  onChange={(e) => {
                    setEnquiryMessage(e.target.value);
                    setFormSubmitted(false);
                  }}
                  placeholder="Tell us your travel dates, preferred destinations, and number of travellers..."
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-8 py-3 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors duration-150 cursor-pointer"
                >
                  <span>Send Enquiry</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {formSubmitted && (
                <div className="rounded-xl bg-emerald-50 border border-light-secondary/30 p-4 flex flex-col gap-3">
                  <p className="font-body text-[14px] text-emerald-700 font-medium">
                    Thank you, {enquiryName}! Your enquiry is ready—send it directly via WhatsApp or Email ({CONTACT_INFO.email}), or call {CONTACT_INFO.phoneDisplay}.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello PRI Travels, my name is ${enquiryName} (${enquiryEmail}${enquiryPhone ? `, ${enquiryPhone}` : ''}). ${enquiryMessage}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-4 py-2 font-label text-[13px] font-semibold hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Continue in WhatsApp</span>
                    </a>
                    <a
                      href={buildEmailUrl(
                        `Sri Lanka Trip Enquiry from ${enquiryName}`,
                        `Name: ${enquiryName}\nEmail: ${enquiryEmail}\nPhone: ${enquiryPhone || 'Not provided'}\n\nMessage:\n${enquiryMessage}`
                      )}
                      className="w-fit inline-flex items-center gap-2 rounded-full border border-light-primary text-light-primary bg-light-surface px-4 py-2 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors"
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

      {/* Experience Spotlight Modal */}
      {activeExperience && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeExperience.title}
          className="fixed inset-0 z-50 bg-deep-ocean-blue/80 flex items-center justify-center p-4"
          onClick={() => setActiveExperience(null)}
        >
          <div
            className="max-w-xl w-full bg-light-surface rounded-2xl overflow-hidden shadow-2xl border border-light-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full">
              <ResilientImage
                src={activeExperience.image}
                alt={activeExperience.alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveExperience(null)}
                aria-label="Close experience details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-deep-ocean-blue/80 text-white hover:bg-light-secondary flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div>
                <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                  {activeExperience.subtitle}
                </span>
                <h3 className="font-headline text-[26px] font-bold text-light-primary mt-1">
                  {activeExperience.title}
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant mt-2">
                  {activeExperience.description}
                </p>
              </div>
              <p className="font-body text-[13px] text-light-primary">
                Featured in: {activeExperience.recommendedDestinations.join(' · ')}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveExperience(null);
                    onNavigate('packages');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  <span>Browse Matching Tours</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveExperience(null);
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-light-primary text-light-primary px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <span>Customise This Experience</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <GalleryLightbox
        photos={galleryPreviewPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
