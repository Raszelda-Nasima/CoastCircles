import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { getUnreadNotificationCount } from '../../services/notificationService';
import useAsync from '../../hooks/useAsync';
import Icon from '../../components/ui/Icon';

// Notification icon with unread count (spec 17.5). The count comes from the service layer.
export function NotificationBell() {
  const unread = useAsync(getUnreadNotificationCount, []);
  const count = unread.status === 'success' ? unread.data : 0;
  const label = count > 0 ? `Notifications, ${count} unread` : 'Notifications';

  return (
    <NavLink to="/app/notifications" className="btn btn-light border position-relative cc-touch d-inline-flex align-items-center justify-content-center" aria-label={label}>
      <Icon name="bell" />
      {count > 0 && (
        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" aria-hidden="true">
          {count}
        </span>
      )}
    </NavLink>
  );
}

// Keeps the chosen nav area open in a dropdown on small screens, so every destination stays reachable
// without horizontal scrolling. Closes on navigation.
export function MobileMenu({ items, label = 'Menu' }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="position-relative d-lg-none">
      <button
        type="button"
        className="btn btn-outline-primary cc-touch"
        aria-expanded={open}
        aria-controls="cc-mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={open ? 'x-lg' : 'list'} />
        <span className="ms-2">{label}</span>
      </button>
      {open && (
        <ul
          id="cc-mobile-menu"
          className="list-group position-absolute end-0 mt-2 shadow"
          style={{ zIndex: 1040, width: 'min(20rem, 90vw)', maxHeight: '70vh', overflowY: 'auto' }}
        >
          {items.map((item) => (
            <li key={item.to} className="list-group-item p-0">
              <NavLink to={item.to} end={item.end} className="d-flex align-items-center gap-2 px-3 py-3 text-decoration-none text-reset" onClick={() => setOpen(false)}>
                <Icon name={item.icon} />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function TopBar({ brand, areaLabel, menuItems, showBell = false, actions }) {
  return (
    <header className="cc-topbar sticky-top bg-white border-bottom">
      <div className="d-flex align-items-center justify-content-between gap-2 px-3 px-md-4 py-2">
        <div className="d-flex align-items-center gap-3 min-w-0">
          <Link to={brand.to} className="text-decoration-none text-reset d-flex align-items-center d-lg-none" aria-label={`${brand.label}, go to home`}>
            {brand.logo}
          </Link>
          {areaLabel && <span className="badge text-bg-light border text-truncate d-none d-md-inline">{areaLabel}</span>}
        </div>
        <div className="d-flex align-items-center gap-2">
          {actions}
          {showBell && <NotificationBell />}
          {menuItems && <MobileMenu items={menuItems} />}
        </div>
      </div>
    </header>
  );
}
