import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/priTravelsData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, anchorId?: string) => void;
}

export function PriTravelsLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dimension = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';
  return (
    <svg
      className={`${dimension} shrink-0`}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="#073B4C" stroke="#E9B44C" strokeWidth="2" />
      <circle cx="31" cy="16" r="5" fill="#E9B44C" />
      <path d="M18 35C18 26 20 20 22 16" stroke="#F4E9D8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M22 16C18 14 14 15 12 18C16 17 19 17 22 16Z" fill="#16876B" />
      <path d="M22 16C25 12 30 12 33 15C29 15 25 16 22 16Z" fill="#16876B" />
      <path d="M22 16C26 17 29 20 30 23C27 20 24 18 22 16Z" fill="#16876B" />
      <path d="M10 34C15 31 20 33 24 34C28 35 33 33 38 34" stroke="#E9B44C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const NAV_ITEMS: Array<{ label: string; route: PageRoute; anchorId?: string }> = [
  { label: 'Home', route: 'home' },
  { label: 'Destinations', route: 'destinations' },
  { label: 'Tour Packages', route: 'packages' },
  { label: 'Homestays', route: 'homestays' },
  { label: 'Experiences', route: 'home', anchorId: 'experiences' },
  { label: 'Gallery', route: 'gallery' },
  { label: 'About Us', route: 'about' },
  { label: 'Contact Us', route: 'contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute, anchorId?: string) => {
    setMobileOpen(false);
    onNavigate(route, anchorId);
  };

  return (
    <header className="sticky top-0 z-50 bg-deep-ocean-blue text-light-on-primary shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4 xl:gap-6">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 shrink-0 text-left cursor-pointer"
        >
          <PriTravelsLogo />
          <div className="flex flex-col">
            <span className="font-headline text-[20px] font-semibold text-white leading-none whitespace-nowrap">
              PRI Travels
            </span>
            <span className="font-label text-[11px] font-medium text-sunset-gold tracking-wide whitespace-nowrap mt-0.5">
              Sri Lanka
            </span>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.anchorId
                ? false
                : currentRoute === item.route ||
                  (currentRoute === 'tour-details' && item.route === 'packages');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.route, item.anchorId)}
                className={`font-label text-[13px] xl:text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive ? 'text-sunset-gold' : 'text-white hover:text-sunset-gold'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center gap-1 rounded-full bg-light-secondary text-light-on-secondary px-6 py-2.5 font-label text-[14px] font-semibold shadow-sm hover:bg-emerald-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Your Trip
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-ocean-700 text-white hover:bg-light-secondary transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-deep-ocean-blue border-t border-ocean-700 px-6 py-4">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.anchorId && currentRoute === item.route;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.route, item.anchorId)}
                  className={`text-left font-label text-[14px] font-semibold py-2 transition-colors ${
                    isActive ? 'text-sunset-gold' : 'text-white hover:text-sunset-gold'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-light-secondary text-light-on-secondary px-6 py-2.5 font-label text-[14px] font-semibold"
            >
              Book Your Trip
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
