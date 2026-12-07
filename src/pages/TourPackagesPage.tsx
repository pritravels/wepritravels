import { useState } from 'react';
import { ArrowRight, Calendar, Compass, Search, Sparkles, Users } from 'lucide-react';
import {
  buildWhatsAppUrl,
  TOUR_PACKAGES,
  type PageRoute,
  type SearchFilterState,
  type TourPackage,
} from '../data/priTravelsData';
import { ResilientImage } from '../components/ResilientImage';

interface TourPackagesPageProps {
  searchState: SearchFilterState;
  onUpdateSearch: (next: SearchFilterState) => void;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

const CATEGORIES: Array<'All' | TourPackage['category']> = [
  'All',
  'Highlights',
  'Beach',
  'Culture',
  'Hill Country',
  'Wildlife',
];

export function TourPackagesPage({
  searchState,
  onUpdateSearch,
  onNavigate,
}: TourPackagesPageProps) {
  const [categoryFilter, setCategoryFilter] = useState<'All' | TourPackage['category']>('All');

  const filteredPackages = TOUR_PACKAGES.filter((pkg) => {
    const matchesCategory = categoryFilter === 'All' || pkg.category === categoryFilter;
    const matchesDestination =
      !searchState.destination || pkg.regions.includes(searchState.destination);
    return matchesCategory && matchesDestination;
  });

  return (
    <>
      <section className="bg-deep-ocean-blue text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4">
          <span className="font-label text-[12px] font-semibold text-sunset-gold uppercase tracking-wider">
            Tailored Sri Lankan Itineraries
          </span>
          <h1 className="font-display text-[34px] lg:text-[48px] leading-[42px] lg:leading-[56px] font-bold text-balance">
            Signature Private Tour Packages
          </h1>
          <p className="font-body text-[16px] lg:text-[18px] leading-[28px] text-sand-50 max-w-2xl">
            Every journey includes a dedicated private vehicle, an experienced local chauffeur-guide, and flexible stops tailored around your group.
          </p>
        </div>
      </section>

      <section className="bg-light-surface py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          {/* Interactive Search / Filter Bar */}
          <div className="bg-warm-sand rounded-2xl p-5 border border-light-outline-variant grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Destination Focus
              </span>
              <div className="relative flex items-center">
                <Compass className="w-4 h-4 absolute left-3 text-light-secondary pointer-events-none" aria-hidden="true" />
                <select
                  value={searchState.destination}
                  onChange={(e) => onUpdateSearch({ ...searchState, destination: e.target.value })}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-10 pr-4 py-2.5 font-body text-[14px] text-light-on-surface"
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
                <Calendar className="w-4 h-4 absolute left-3 text-light-secondary pointer-events-none" aria-hidden="true" />
                <input
                  type="date"
                  value={searchState.travelDate}
                  onChange={(e) => onUpdateSearch({ ...searchState, travelDate: e.target.value })}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-10 pr-4 py-2.5 font-body text-[14px] text-light-on-surface"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Travellers
              </span>
              <div className="relative flex items-center">
                <Users className="w-4 h-4 absolute left-3 text-light-secondary pointer-events-none" aria-hidden="true" />
                <select
                  value={searchState.travellers}
                  onChange={(e) => onUpdateSearch({ ...searchState, travellers: e.target.value })}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface pl-10 pr-4 py-2.5 font-body text-[14px] text-light-on-surface"
                >
                  <option value="2">2 Travellers</option>
                  <option value="1">1 Solo Traveller</option>
                  <option value="4">4 Travellers (Family)</option>
                  <option value="6">6+ Group</option>
                </select>
              </div>
            </label>

            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All');
                onUpdateSearch({ destination: '', travelDate: '', travellers: '2' });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-light-primary text-light-primary px-5 py-2.5 font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setCategoryFilter(category)}
                className={`px-4 py-2 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  categoryFilter === category
                    ? 'bg-deep-ocean-blue text-white'
                    : 'bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-primary-container'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Packages Grid */}
          {filteredPackages.length === 0 ? (
            <div className="bg-warm-sand rounded-2xl p-10 text-center border border-light-outline-variant flex flex-col items-center gap-3">
              <p className="font-headline text-[22px] font-semibold text-light-primary">
                No single preset matches that exact combination—let&apos;s tailor one for you.
              </p>
              <p className="font-body text-[14px] text-light-on-surface-variant max-w-lg">
                Reset the filter above or request a custom private route covering your chosen Sri Lankan destinations.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('All');
                  onUpdateSearch({ ...searchState, destination: '' });
                }}
                className="mt-2 rounded-full bg-light-secondary text-white px-6 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 cursor-pointer"
              >
                Show All Tour Packages
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredPackages.map((pkg) => (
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
                    <div className="p-6 flex flex-col gap-2">
                      <p className="font-label text-[12px] font-semibold text-light-secondary">
                        {pkg.category} · Contact for Price
                      </p>
                      <h2 className="font-headline text-[22px] leading-[30px] font-semibold text-light-primary">
                        {pkg.title}
                      </h2>
                      <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                        {pkg.shortDescription}
                      </p>
                    </div>
                  </div>
                  <footer className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigate('tour-details', pkg.slug)}
                      className="inline-flex items-center justify-center rounded-full border border-light-primary text-light-primary px-4 py-2 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
                    >
                      View Details
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello PRI Travels, I would like to enquire about the ${pkg.title} (${pkg.durationLabel})${
                          searchState.travelDate ? ` starting around ${searchState.travelDate}` : ''
                        } for ${searchState.travellers || '2'} travellers.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-light-secondary text-light-on-secondary px-4 py-2 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors"
                    >
                      Enquire Now
                    </a>
                  </footer>
                </article>
              ))}

              <article className="bg-deep-ocean-blue text-white rounded-2xl p-8 flex flex-col justify-between h-full shadow-md">
                <div className="flex flex-col gap-4">
                  <span className="w-12 h-12 rounded-full bg-light-tertiary text-light-on-tertiary flex items-center justify-center">
                    <Sparkles className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <h2 className="font-headline text-[28px] leading-[36px] font-semibold text-white">
                    Bespoke Sri Lanka Journey
                  </h2>
                  <p className="font-body text-[15px] leading-[24px] text-sand-50">
                    Combine any coastline, hill-country train segment, or national park safari on your own schedule.
                  </p>
                </div>
                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-light-tertiary text-light-on-tertiary px-6 py-3 font-label text-[14px] font-semibold hover:bg-gold-100 transition-colors cursor-pointer"
                  >
                    <span>Request Custom Itinerary</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
