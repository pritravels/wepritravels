import { Camera, Mail, MessageCircle, Phone } from 'lucide-react';
import { buildEmailUrl, buildWhatsAppUrl, CONTACT_INFO, type PageRoute } from '../data/priTravelsData';
import { PriTravelsLogo } from './Navbar';

interface FooterProps {
  onNavigate: (route: PageRoute, anchorId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-deep-ocean-blue text-light-on-primary pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <PriTravelsLogo size="sm" />
              <span className="font-headline text-[20px] font-semibold text-white">
                PRI Travels
              </span>
            </div>
            <p className="font-body text-[13px] leading-[20px] text-sand-50">
              Curated Sri Lankan tours, coastal getaways, and private chauffeur-guided journeys from Ambalangoda, Galle.
            </p>
            <div className="flex items-center gap-2">
              <a
                href={buildWhatsAppUrl('Hello PRI Travels, I would like to enquire about a trip to Sri Lanka.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp PRI Travels"
                className="w-9 h-9 rounded-full bg-ocean-700 text-white flex items-center justify-center hover:bg-light-secondary transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.telHref}
                aria-label="Call PRI Travels"
                className="w-9 h-9 rounded-full bg-ocean-700 text-white flex items-center justify-center hover:bg-light-secondary transition-colors duration-150"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildEmailUrl('Sri Lanka Trip Enquiry — PRI Travels', 'Hello PRI Travels,\n\nI would like to enquire about travelling in Sri Lanka.')}
                aria-label="Email PRI Travels"
                className="w-9 h-9 rounded-full bg-ocean-700 text-white flex items-center justify-center hover:bg-light-secondary transition-colors duration-150"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                aria-label="Explore Photo Gallery"
                className="w-9 h-9 rounded-full bg-ocean-700 text-white flex items-center justify-center hover:bg-light-secondary transition-colors duration-150 cursor-pointer"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-title text-[16px] font-semibold text-sunset-gold">Quick Links</h3>
            <ul className="flex flex-col gap-1.5 font-body text-[13px] text-sand-50">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('destinations')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Destinations
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('packages')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Tour Packages
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('homestays')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Homestay Experiences
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('gallery')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Gallery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-title text-[16px] font-semibold text-sunset-gold">Popular Destinations</h3>
            <ul className="flex flex-col gap-1.5 font-body text-[13px] text-sand-50">
              <li>
                <button type="button" onClick={() => onNavigate('destinations', 'galle')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Galle Dutch Fort
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('destinations', 'ella')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Ella &amp; Nine Arch Bridge
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('destinations', 'sigiriya')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Sigiriya Rock Fortress
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('destinations', 'mirissa')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Mirissa Beaches
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('destinations', 'kandy')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Kandy Cultural Heritage
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('destinations', 'yala')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Yala National Park
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('destinations', 'madu-river')} className="hover:text-sunset-gold transition-colors cursor-pointer">
                  Madu River (Balapitiya)
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-[16px] font-semibold text-sunset-gold">Contact Details</h3>
            <p className="font-body text-[13px] text-sand-50">PRI Travels</p>
            <p className="font-body text-[13px] text-sand-50">{CONTACT_INFO.location}</p>
            <a href={CONTACT_INFO.telHref} className="font-body text-[13px] text-sand-50 hover:text-sunset-gold tabular-nums">
              Phone: {CONTACT_INFO.phoneDisplay}
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="font-body text-[13px] text-sand-50 hover:text-sunset-gold break-all"
            >
              Email: {CONTACT_INFO.email}
            </a>
            <a
              href={buildWhatsAppUrl('Hello PRI Travels, I would like to plan a journey in Sri Lanka.')}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[13px] text-sunset-gold hover:underline tabular-nums"
            >
              WhatsApp: {CONTACT_INFO.whatsappDisplay}
            </a>
          </div>
        </div>

        <div className="border-t border-ocean-700 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-[13px] text-sand-100">
          <p>© 2026 PRI Travels. All rights reserved.</p>
          <p>{CONTACT_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
