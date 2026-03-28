import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { AppShell } from '@/components/layout';
import { Onboarding } from '@/components/onboarding/Onboarding';
import { MapPage } from '@/pages/MapPage';
import { RankingsPage } from '@/pages/RankingsPage';
import { CrewsPage } from '@/pages/CrewsPage';
import { EventsPage } from '@/pages/EventsPage';
import { ProfilePage } from '@/pages/ProfilePage';

export function App() {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-bg-primary">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-coral to-coral-light flex items-center justify-center animate-pulse">
            <span className="text-2xl font-bold text-white">ZR</span>
          </div>
          <p className="text-text-tertiary text-sm">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Onboarding />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<MapPage />} />
          <Route path="/rankings" element={<RankingsPage />} />
          <Route path="/crews" element={<CrewsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
