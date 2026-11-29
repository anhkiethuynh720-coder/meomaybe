import { useState, useEffect, useCallback } from 'react';
import { ConsultationContext, ConsultationSubmission, PageRoute, TourItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { HomePage } from './pages/HomePage';
import { ToursPage } from './pages/ToursPage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import { FlightsSubpage } from './pages/FlightsSubpage';
import { HotelsSubpage } from './pages/HotelsSubpage';
import { InsuranceSubpage } from './pages/InsuranceSubpage';
import { GuidesPage } from './pages/GuidesPage';
import { ContactPage } from './pages/ContactPage';

const SUBMISSIONS_STORAGE_KEY = 'vandu_consultation_submissions_v1';

const ROUTE_HASH_MAP: Record<PageRoute, string> = {
  home: '#/',
  tours: '#/tour',
  services: '#/dich-vu',
  'services/flights': '#/dich-vu/ve-may-bay',
  'services/hotels': '#/dich-vu/khach-san',
  'services/insurance': '#/dich-vu/bao-hiem-du-lich',
  guides: '#/cam-nang',
  contact: '#/lien-he',
};

function parseRouteFromHash(hash: string): PageRoute {
  const clean = hash.replace(/^#/, '') || '/';
  const match = (Object.entries(ROUTE_HASH_MAP) as [PageRoute, string][]).find(
    ([, path]) => path.replace(/^#/, '') === clean
  );
  return match ? match[0] : 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    parseRouteFromHash(window.location.hash)
  );
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultContext, setConsultContext] = useState<ConsultationContext | null>(null);
  const [pendingTour, setPendingTour] = useState<TourItem | null>(null);
  const [submissions, setSubmissions] = useState<ConsultationSubmission[]>(() => {
    try {
      const saved = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(parseRouteFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(submissions));
    } catch {
      // ignore storage errors
    }
  }, [submissions]);

  const navigate = useCallback((route: PageRoute) => {
    setActiveRoute(route);
    const targetHash = ROUTE_HASH_MAP[route];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openConsultModal = useCallback((ctx?: ConsultationContext) => {
    setConsultContext(ctx ?? null);
    setConsultOpen(true);
  }, []);

  const handleAddSubmission = useCallback(
    (payload: Omit<ConsultationSubmission, 'id' | 'createdAt'>) => {
      const now = new Date();
      const formattedTime = `${now.toLocaleDateString('vi-VN')} ${now.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      })}`;
      const record: ConsultationSubmission = {
        ...payload,
        id: `req-${Date.now()}`,
        createdAt: formattedTime,
      };
      setSubmissions((prev) => [record, ...prev]);
    },
    []
  );

  const handleSelectTourFromHome = useCallback(
    (tour: TourItem) => {
      setPendingTour(tour);
      navigate('tours');
    },
    [navigate]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={navigate}
        onOpenConsult={() => openConsultModal()}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenConsult={openConsultModal}
            onSelectTourFromHome={handleSelectTourFromHome}
          />
        )}
        {activeRoute === 'tours' && (
          <ToursPage
            initialSelectedTour={pendingTour}
            onClearInitialTour={() => setPendingTour(null)}
            onOpenConsult={openConsultModal}
          />
        )}
        {activeRoute === 'services' && (
          <ServicesHubPage onNavigate={navigate} onOpenConsult={openConsultModal} />
        )}
        {activeRoute === 'services/flights' && (
          <FlightsSubpage onNavigate={navigate} onOpenConsult={openConsultModal} />
        )}
        {activeRoute === 'services/hotels' && (
          <HotelsSubpage onNavigate={navigate} onOpenConsult={openConsultModal} />
        )}
        {activeRoute === 'services/insurance' && (
          <InsuranceSubpage onNavigate={navigate} onOpenConsult={openConsultModal} />
        )}
        {activeRoute === 'guides' && <GuidesPage onOpenConsult={openConsultModal} />}
        {activeRoute === 'contact' && (
          <ContactPage
            submissions={submissions}
            onSubmit={handleAddSubmission}
            onClearHistory={() => setSubmissions([])}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ConsultationModal
        isOpen={consultOpen}
        context={consultContext}
        onClose={() => setConsultOpen(false)}
        onSubmit={handleAddSubmission}
        onViewAllSubmissions={() => navigate('contact')}
      />
    </div>
  );
}
