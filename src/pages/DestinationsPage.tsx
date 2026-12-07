import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DESTINATIONS,
  TOUR_PACKAGES,
  type DestinationItem,
  type PageRoute,
} from '../data/priTravelsData';
import { ResilientImage } from '../components/ResilientImage';

interface DestinationsPageProps {
  focusedDestinationId?: string;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

const REGIONS: Array<'All' | DestinationItem['region']> = [
  'All',
  'South Coast',
  'Hill Country',
  'Cultural Triangle',
  'Wildlife',
];

export function DestinationsPage({ focusedDestinationId, onNavigate }: DestinationsPageProps) {
  const [regionFilter, setRegionFilter] = useState<'All' | DestinationItem['region']>('All');

  useEffect(() => {
    if (focusedDestinationId) {
      setRegionFilter('All');
      setTimeout(() => {
        const el = document.getElementById(`dest-${focusedDestinationId}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }, [focusedDestinationId]);

  const filtered =
    regionFilter === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === regionFilter);

  return (
    <>
      <section className="bg-deep-ocean-blue text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4">
          <span className="font-label text-[12px] font-semibold text-sunset-gold uppercase tracking-wider">
            Sri Lanka Island Guide
          </span>
          <h1 className="font-display text-[34px] lg:text-[48px] leading-[42px] lg:leading-[56px] font-bold text-balance">
            Destinations Across the Pearl of the Indian Ocean
          </h1>
          <p className="font-body text-[16px] lg:text-[18px] leading-[28px] text-sand-50 max-w-2xl">
            Explore our signature regions—from UNESCO rock citadels and misty tea estates to golden southern bays and leopard reserves.
          </p>
        </div>
      </section>

      <section className="bg-warm-sand py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          {/* Interactive Region Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`px-4 py-2 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  regionFilter === region
                    ? 'bg-deep-ocean-blue text-white'
                    : 'bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-primary-container'
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-8">
            {filtered.map((dest, index) => {
              const relatedTours = TOUR_PACKAGES.filter((pkg) => pkg.regions.includes(dest.id));
              const isHighlighted = focusedDestinationId === dest.id;
              return (
                <article
                  key={dest.id}
                  id={`dest-${dest.id}`}
                  className={`bg-light-surface rounded-2xl overflow-hidden border shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch ${
                    isHighlighted ? 'border-light-secondary ring-2 ring-light-secondary/30' : 'border-light-outline-variant'
                  }`}
                >
                  <div className={`lg:col-span-5 min-h-[260px] ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <ResilientImage
                      src={dest.image}
                      alt={dest.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-3 text-[13px] text-light-secondary font-label font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-4 h-4" aria-hidden="true" />
                          {dest.region}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-light-on-surface-variant">
                          <Calendar className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                          Best time: {dest.bestTime}
                        </span>
                      </div>

                      <h2 className="font-headline text-[28px] lg:text-[32px] font-bold text-light-primary">
                        {dest.name}
                      </h2>

                      <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                        {dest.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                        {dest.highlights.map((hl) => (
                          <div key={hl} className="flex items-center gap-2 font-body text-[13px] text-light-primary">
                            <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-light-outline-variant">
                      {relatedTours[0] && (
                        <button
                          type="button"
                          onClick={() => onNavigate('tour-details', relatedTours[0].slug)}
                          className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-white px-5 py-2.5 font-label text-[13px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                        >
                          <span>See {relatedTours[0].title}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                      <a
                        href={buildWhatsAppUrl(`Hello PRI Travels, I would like to include ${dest.name} in my Sri Lanka itinerary.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-light-primary text-light-primary px-5 py-2.5 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors"
                      >
                        <span>Enquire About {dest.name}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
