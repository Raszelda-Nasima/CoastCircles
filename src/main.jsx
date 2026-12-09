import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/app.scss';
import AppRoutes from './app/routes/AppRoutes';
import { UserProvider } from './auth/UserContext';
import { currentUser } from './mocks/currentUser';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider value={currentUser}>
        <AppRoutes />
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
);
