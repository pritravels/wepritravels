import { useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { FirebaseProvider } from './contexts/FirebaseContext';
import type { PageRoute, SearchFilterState } from './data/priTravelsData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { HomestaysPage } from './pages/HomestaysPage';
import { TourDetailsPage } from './pages/TourDetailsPage';
import { TourPackagesPage } from './pages/TourPackagesPage';

interface RouteState {
  route: PageRoute;
  param?: string;
}

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'home') return { route: 'home' };
  if (raw === 'experiences') return { route: 'home', param: 'experiences' };
  if (raw === 'about') return { route: 'about' };
  if (raw === 'homestays') return { route: 'homestays' };
  if (raw === 'gallery') return { route: 'gallery' };
  if (raw === 'contact') return { route: 'contact' };
  if (raw === 'packages') return { route: 'packages' };
  if (raw.startsWith('destinations')) {
    const [, destId] = raw.split('/');
    return { route: 'destinations', param: destId };
  }
  if (raw.startsWith('tour-details/')) {
    const [, slug] = raw.split('/');
    return { route: 'tour-details', param: slug };
  }
  return { route: 'home' };
}

export default function App() {
  const [routeState, setRouteState] = useState<RouteState>(() => parseHash());
  const [searchState, setSearchState] = useState<SearchFilterState>({
    destination: '',
    travelDate: '',
    travellers: '2',
  });
  const [contactPrefill, setContactPrefill] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => setRouteState(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((route: PageRoute, param?: string) => {
    setRouteState({ route, param });

    let nextHash = `#${route}`;
    if (route === 'home' && param === 'experiences') {
      nextHash = '#experiences';
    } else if (param) {
      nextHash = `#${route}/${param}`;
    }

    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (route === 'home' && param === 'experiences') {
      setTimeout(() => {
        document.getElementById('experiences')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else if (route !== 'destinations' || !param) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleEnquireHomestay = useCallback(
    (_locationName: string) => {
      setContactPrefill(
        'I would like to enquire about the Homestay Experience with a local family in Ambalangoda, Sri Lanka. Please share details for my travel dates.'
      );
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
          <Navbar currentRoute={routeState.route} onNavigate={handleNavigate} />

          <main className="flex-1">
            {routeState.route === 'home' && (
              <HomePage
                searchState={searchState}
                onUpdateSearch={setSearchState}
                onNavigate={handleNavigate}
                onEnquireHomestay={handleEnquireHomestay}
              />
            )}
            {routeState.route === 'about' && <AboutPage onNavigate={handleNavigate} />}
            {routeState.route === 'destinations' && (
              <DestinationsPage
                focusedDestinationId={routeState.param}
                onNavigate={handleNavigate}
              />
            )}
            {routeState.route === 'packages' && (
              <TourPackagesPage
                searchState={searchState}
                onUpdateSearch={setSearchState}
                onNavigate={handleNavigate}
              />
            )}
            {routeState.route === 'homestays' && (
              <HomestaysPage
                onNavigate={handleNavigate}
                onEnquireHomestay={handleEnquireHomestay}
              />
            )}
            {routeState.route === 'tour-details' && (
              <TourDetailsPage
                slug={routeState.param}
                searchState={searchState}
                onNavigate={handleNavigate}
              />
            )}
            {routeState.route === 'gallery' && <GalleryPage />}
            {routeState.route === 'contact' && (
              <ContactPage searchState={searchState} prefillTopic={contactPrefill} />
            )}
          </main>

          <Footer onNavigate={handleNavigate} />
        </div>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
