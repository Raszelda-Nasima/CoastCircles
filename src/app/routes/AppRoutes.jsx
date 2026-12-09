import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from '../shell/PublicLayout';
import AppShell from '../shell/AppShell';
import { useUser } from '../../auth/UserContext';
import { hasActiveOrganiserAppointment, isAdministrator } from '../../auth/permissions';
import { RequireAdministrator, RequireOrganiser } from '../../auth/guards';
import {
  ADMIN_NAV,
  MEMBER_BOTTOM_NAV,
  MEMBER_SIDEBAR_NAV,
  ORGANISER_NAV,
  PUBLIC_NAV,
} from '../../navigation/navConfig';
import LandingPage from '../../features/public/LandingPage';
import AboutPage from '../../features/public/AboutPage';
import { LoginPage, SignUpPage } from '../../features/public/AuthPages';
import MemberHomePage from '../../features/member/MemberHomePage';
import NotificationsPage from '../../features/member/NotificationsPage';
import ProfilePage from '../../features/member/ProfilePage';
import PendingIntegrationPage from '../../features/shared/PendingIntegrationPage';
import NotFoundPage from '../../features/shared/NotFoundPage';

// Screens that have real Phase 1 content. Every other nav destination falls back to PendingIntegrationPage.
const screens = {
  '/': <LandingPage />,
  '/about': <AboutPage />,
  '/app/home': <MemberHomePage />,
  '/app/notifications': <NotificationsPage />,
  '/app/profile': <ProfilePage />,
};

function screenFor(item) {
  return screens[item.to] ?? <PendingIntegrationPage title={item.label} eyebrow={item.eyebrow} />;
}

// Converts an absolute nav path into a child route path relative to its parent area.
function relativePath(item, prefix) {
  return item.to === prefix ? '' : item.to.slice(prefix.length + 1);
}

function MemberShell() {
  const user = useUser();
  const sideSections = [];
  if (hasActiveOrganiserAppointment(user)) {
    sideSections.push({ label: 'Organiser', items: [{ to: '/organiser', label: 'Organiser area', icon: 'briefcase' }] });
  }
  if (isAdministrator(user)) {
    sideSections.push({ label: 'Administration', items: [{ to: '/admin', label: 'Administration', icon: 'shield-lock' }] });
  }
  return (
    <AppShell
      area="member"
      areaLabel="Member"
      homeTo="/app/home"
      sideItems={MEMBER_SIDEBAR_NAV}
      sideSections={sideSections}
      bottomItems={MEMBER_BOTTOM_NAV}
      showBell
    />
  );
}

function OrganiserShell() {
  return (
    <AppShell
      area="organiser"
      areaLabel="Organiser area"
      homeTo="/organiser"
      sideItems={ORGANISER_NAV}
      sideSections={[{ label: 'Switch area', items: [{ to: '/app/home', label: 'Member area', icon: 'arrow-left-circle' }] }]}
    />
  );
}

function AdminShell() {
  return (
    <AppShell
      area="admin"
      areaLabel="Administration"
      homeTo="/admin"
      sideItems={ADMIN_NAV}
      sideSections={[{ label: 'Switch area', items: [{ to: '/app/home', label: 'Member area', icon: 'arrow-left-circle' }] }]}
    />
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        {PUBLIC_NAV.map((item) => (
          <Route key={item.to} path={item.to === '/' ? undefined : item.to.slice(1)} index={item.to === '/'} element={screenFor(item)} />
        ))}
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignUpPage />} />
      </Route>

      <Route path="/app" element={<MemberShell />}>
        <Route index element={<Navigate to="home" replace />} />
        {MEMBER_SIDEBAR_NAV.map((item) => (
          <Route key={item.to} path={relativePath(item, '/app')} element={screenFor(item)} />
        ))}
      </Route>

      <Route path="/organiser" element={<RequireOrganiser />}>
        <Route element={<OrganiserShell />}>
          {ORGANISER_NAV.map((item) => (
            <Route key={item.to} index={item.to === '/organiser'} path={item.to === '/organiser' ? undefined : relativePath(item, '/organiser')} element={screenFor(item)} />
          ))}
        </Route>
      </Route>

      <Route path="/admin" element={<RequireAdministrator />}>
        <Route element={<AdminShell />}>
          {ADMIN_NAV.map((item) => (
            <Route key={item.to} index={item.to === '/admin'} path={item.to === '/admin' ? undefined : relativePath(item, '/admin')} element={screenFor(item)} />
          ))}
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
