import { ArrowRight, Award, Car, HeartHandshake, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT_INFO, IMAGES, type PageRoute } from '../data/priTravelsData';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute, anchorId?: string) => void;
}

const VALUES = [
  {
    icon: HeartHandshake,
    title: 'Hospitality Rooted in Ambalangoda',
    description:
      'Born on Sri Lanka’s vibrant southern coast, we welcome every traveller like family—sharing hidden coastal cafés, artisan mask workshops, and unhurried scenic stops.',
  },
  {
    icon: Car,
    title: 'Private, Comfortable Fleet',
    description:
      'Travel in clean, late-model air-conditioned sedans, SUVs, and touring vans driven by licensed, English-speaking chauffeur-guides.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent & Flexible Planning',
    description:
      'Clear itineraries with zero hidden fees, direct WhatsApp access throughout your journey, and room to linger wherever you fall in love with a view.',
  },
  {
    icon: Award,
    title: 'Curated Local Partnerships',
    description:
      'From ethical Mirissa whale-watching vessels to experienced Yala trackers and family-run hill-country estates, we work directly with trusted island hosts.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      <section className="relative bg-deep-ocean-blue text-white py-20">
        <ResilientImage
          src={IMAGES.galle}
          alt="Historic Galle coastline near Ambalangoda"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-light-tertiary text-light-on-tertiary px-4 py-1 font-label text-[12px] font-semibold">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>About PRI Travels · {CONTACT_INFO.location}</span>
            </span>
            <h1 className="font-display text-[34px] lg:text-[48px] leading-[42px] lg:leading-[56px] font-bold text-balance">
              Local Sri Lankan Specialists Crafting Personal Journeys
            </h1>
            <p className="font-body text-[17px] leading-[28px] text-sand-50 text-pretty">
              From airport welcome to farewell sunset, PRI Travels pairs genuine southern island warmth with reliable, private touring across Sri Lanka.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-light-surface py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
            <ResilientImage
              src={IMAGES.welcome}
              alt="Palm-lined coastal highway in Ambalangoda, Galle"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="font-headline text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-bold text-light-primary">
              Born by the Ocean in Ambalangoda, Galle
            </h2>
            <p className="font-body text-[15px] leading-[26px] text-light-on-surface-variant">
              Known across Sri Lanka for traditional carved masks, coastal spice gardens, and tranquil beaches, Ambalangoda is where PRI Travels began with one simple goal: helping visitors experience the island as a welcome guest rather than a rushed tourist.
            </p>
            <p className="font-body text-[15px] leading-[26px] text-light-on-surface-variant">
              Whether you are a couple seeking misty tea hills in Ella, a family hoping to spot leopards in Yala and blue whales in Mirissa, or solo explorers tracing ancient kingdoms in Sigiriya and Kandy, our team designs every route around your dates and travel style.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('packages')}
                className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-6 py-3 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                <span>Explore Tour Packages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl('Hello PRI Travels, I would like to learn more about planning a private Sri Lanka tour.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-light-primary text-light-primary px-6 py-3 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-warm-sand py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="max-w-2xl">
            <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
              How We Travel
            </span>
            <h2 className="font-headline text-[28px] lg:text-[36px] font-bold text-light-primary mt-1">
              What Sets PRI Travels Apart
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-light-surface rounded-2xl p-6 border border-light-outline-variant shadow-sm flex items-start gap-4"
                >
                  <span className="w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-headline text-[20px] font-semibold text-light-primary">
                      {val.title}
                    </h3>
                    <p className="mt-1.5 font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
