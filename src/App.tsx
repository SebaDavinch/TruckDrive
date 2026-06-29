import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell } from './components/layout/AppShell';
import { useAuthStore } from './store/auth';

import LandingPage              from './pages/landing/LandingPage';
import LoginPage                from './pages/auth/LoginPage';
import RegisterPage             from './pages/auth/RegisterPage';
import DashboardPage            from './pages/dashboard/DashboardPage';
import MarketPage               from './pages/market/MarketPage';
import CompanyPage              from './pages/company/CompanyPage';
import CreateCompany            from './pages/company/CreateCompany';
import ManageCompany            from './pages/company/ManageCompany';
import RosterPage               from './pages/roster/RosterPage';
import HiringPage               from './pages/hiring/HiringPage';
import VakPage                  from './pages/vak/VakPage';
import AdminPage                from './pages/admin/AdminPage';
import LeaderboardPage          from './pages/leaderboard/LeaderboardPage';
import ProfilePage              from './pages/profile/ProfilePage';
import ConvoyPage               from './pages/convoy/ConvoyPage';
import EventsPage               from './pages/events/EventsPage';
import ServersPage              from './pages/servers/ServersPage';
import DownloadPage             from './pages/download/DownloadPage';
import FaqPage                  from './pages/faq/FaqPage';
import WikiPage                 from './pages/wiki/WikiPage';
import SupportPage              from './pages/support/SupportPage';
import VtcUpgradesPage          from './pages/vtcUpgrades/VtcUpgradesPage';
import EconomyPage              from './pages/economy/EconomyPage';
import GalleryPage              from './pages/gallery/GalleryPage';
import BadgesPage               from './pages/badges/BadgesPage';
import RolesPage                from './pages/roles/RolesPage';
import DiscordPage              from './pages/discord/DiscordPage';
import TruckMarketPage          from './pages/truckMarket/TruckMarketPage';
import UserSettingsPage         from './pages/settings/UserSettingsPage';
import DriverProfilePage        from './pages/driverProfile/DriverProfilePage';
import EventCreatePage          from './pages/eventCreate/EventCreatePage';
import EventDetailPage          from './pages/eventDetail/EventDetailPage';
import JobDetailPage            from './pages/jobDetail/JobDetailPage';
import CompletedJobDetailPage   from './pages/completedJobDetail/CompletedJobDetailPage';
import TruckDetailPage          from './pages/truckDetail/TruckDetailPage';
import VtcWorldPage             from './pages/vtcWorld/VtcWorldPage';
import MapPage                  from './pages/map/MapPage';
import MapWidgetPage            from './pages/map/MapWidgetPage';

const qc = new QueryClient();

function Guard({ children }: { children: React.ReactNode }) {
  const { isAuth } = useAuthStore();
  return isAuth ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <Routes>
          {/* Public landing — full screen, no shell */}
          <Route path="/"         element={<LandingPage />} />
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/download"          element={<DownloadPage />} />
          <Route path="/faq"               element={<FaqPage />} />
          <Route path="/wiki"              element={<WikiPage />} />
          <Route path="/support"           element={<SupportPage />} />
          {/* Map widgets — standalone, no shell */}
          <Route path="/map/widget/:slug"  element={<MapWidgetPage />} />
          {/* Public standalone pages */}
          <Route path="/leaderboard"            element={<LeaderboardPage />} />

          {/* App — sidebar shell */}
          <Route element={<AppShell />}>
            <Route path="/dashboard"              element={<DashboardPage />} />
            <Route path="/market"                 element={<MarketPage />} />
            <Route path="/company/create"         element={<Guard><CreateCompany /></Guard>} />
            <Route path="/company/:slug"          element={<CompanyPage />} />
            <Route path="/company/:slug/manage"   element={<Guard><ManageCompany /></Guard>} />
            <Route path="/roster"                 element={<Guard><RosterPage /></Guard>} />
            <Route path="/hiring"                 element={<Guard><HiringPage /></Guard>} />
            <Route path="/vak"                    element={<Guard><VakPage /></Guard>} />
            <Route path="/admin"                  element={<Guard><AdminPage /></Guard>} />
            <Route path="/profile"                element={<Guard><ProfilePage /></Guard>} />
            <Route path="/convoy"                 element={<Guard><ConvoyPage /></Guard>} />
            <Route path="/events"                 element={<EventsPage />} />
            <Route path="/events/create"          element={<Guard><EventCreatePage /></Guard>} />
            <Route path="/events/:id"             element={<EventDetailPage />} />
            <Route path="/servers"                element={<ServersPage />} />
            <Route path="/vtc-upgrades"           element={<Guard><VtcUpgradesPage /></Guard>} />
            <Route path="/economy"                element={<Guard><EconomyPage /></Guard>} />
            <Route path="/gallery"                element={<GalleryPage />} />
            <Route path="/badges"                 element={<Guard><BadgesPage /></Guard>} />
            <Route path="/roles"                  element={<Guard><RolesPage /></Guard>} />
            <Route path="/discord"                element={<Guard><DiscordPage /></Guard>} />
            <Route path="/trucks"                 element={<Guard><TruckMarketPage /></Guard>} />
            <Route path="/trucks/:id"             element={<Guard><TruckDetailPage /></Guard>} />
            <Route path="/settings"               element={<Guard><UserSettingsPage /></Guard>} />
            <Route path="/drivers/:id"            element={<DriverProfilePage />} />
            <Route path="/jobs/:id"               element={<Guard><CompletedJobDetailPage /></Guard>} />
            <Route path="/market/:id"             element={<JobDetailPage />} />
            <Route path="/vtc-world"              element={<Guard><VtcWorldPage /></Guard>} />
            <Route path="/map"                    element={<MapPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
