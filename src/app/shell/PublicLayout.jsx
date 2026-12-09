import { Link, Outlet } from 'react-router-dom';
import CoastCirclesLogo from '../../components/brand/CoastCirclesLogo';
import { ShellNavLink } from './SideNav';
import { PUBLIC_NAV } from '../../navigation/navConfig';
import Icon from '../../components/ui/Icon';

// Public header: logo, public navigation and Log In / Sign Up (spec 17.4).
// Desktop shows inline links; mobile collapses them into a disclosure menu.
export default function PublicLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <header className="cc-public-header sticky-top">
        <div className="container-fluid cc-page py-2 px-3 px-md-4 d-flex align-items-center justify-content-between gap-3" style={{ paddingBottom: '0.5rem' }}>
          <Link to="/" className="text-decoration-none text-reset" aria-label="CoastCircles home">
            <CoastCirclesLogo />
          </Link>

          <nav aria-label="Public navigation" className="d-none d-lg-flex align-items-center gap-1">
            {PUBLIC_NAV.map((item) => (
              <ShellNavLink key={item.to} item={item} />
            ))}
          </nav>

          <div className="d-none d-lg-flex align-items-center gap-2">
            <Link to="/login" className="btn btn-outline-primary cc-touch">Log In</Link>
            <Link to="/signup" className="btn btn-primary cc-touch">Sign Up</Link>
          </div>

          <details className="position-relative d-lg-none">
            <summary className="btn btn-outline-primary cc-touch d-inline-flex align-items-center" style={{ listStyle: 'none' }}>
              <Icon name="list" />
              <span className="ms-2">Menu</span>
            </summary>
            <div className="list-group position-absolute end-0 mt-2 shadow" style={{ zIndex: 1040, width: 'min(20rem, 90vw)' }}>
              {PUBLIC_NAV.map((item) => (
                <ShellNavLink key={item.to} item={item} className="list-group-item list-group-item-action" />
              ))}
              <Link to="/login" className="list-group-item list-group-item-action">Log In</Link>
              <Link to="/signup" className="list-group-item list-group-item-action fw-semibold">Sign Up</Link>
            </div>
          </details>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="border-top bg-white">
        <div className="cc-page py-4 text-muted small d-flex flex-column flex-md-row justify-content-between gap-2">
          <span>CoastCircles · Swakopmund and Walvis Bay, Namibia</span>
          <span>Prototype: backend integration pending</span>
        </div>
      </footer>
    </div>
  );
}
