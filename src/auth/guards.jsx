import { Navigate, Outlet } from 'react-router-dom';
import PageContainer from '../components/ui/PageContainer';
import { PermissionDeniedState } from '../components/ui';
import { useUser } from './UserContext';
import { hasActiveOrganiserAppointment, isAdministrator } from './permissions';

// Route guards. They hide and block screens for display purposes only; the backend enforces access (spec 9.1).
export function RequireOrganiser() {
  const user = useUser();
  if (!hasActiveOrganiserAppointment(user)) {
    return (
      <PageContainer title="Organiser area">
        <PermissionDeniedState title="Organiser access required">
          The Organiser area is available only when you hold an active appointment for at least one Circle.
        </PermissionDeniedState>
      </PageContainer>
    );
  }
  return <Outlet />;
}

export function RequireAdministrator() {
  const user = useUser();
  if (!isAdministrator(user)) {
    return (
      <PageContainer title="Administration">
        <PermissionDeniedState title="Administrator access required" />
      </PageContainer>
    );
  }
  return <Outlet />;
}

export function RedirectToMemberHome() {
  return <Navigate to="/app/home" replace />;
}
