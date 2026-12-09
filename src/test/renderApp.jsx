import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../app/routes/AppRoutes';
import { UserProvider } from '../auth/UserContext';
import { personas } from '../mocks/currentUser';

// Renders the full route tree at a path for a given persona (member, organiser or administrator).
export function renderApp(path, persona = personas.organiser) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <UserProvider value={persona}>
        <AppRoutes />
      </UserProvider>
    </MemoryRouter>,
  );
}
