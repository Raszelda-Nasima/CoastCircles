import { NavLink } from 'react-router-dom';
import Icon from '../../components/ui/Icon';

// Reusable link item for every navigation area. aria-current="page" is set by NavLink automatically.
export function ShellNavLink({ item, className = '', onClick }) {
  return (
    <NavLink to={item.to} end={item.end} className={`nav-link ${className}`.trim()} onClick={onClick}>
      <Icon name={item.icon} />
      <span>{item.label}</span>
    </NavLink>
  );
}

export function SideNav({ areaLabel, items, sections = [] }) {
  return (
    <nav aria-label={`${areaLabel} navigation`} className="px-2 pb-4">
      <ul className="nav flex-column gap-1 list-unstyled mb-0">
        {items.map((item) => (
          <li key={item.to}>
            <ShellNavLink item={item} />
          </li>
        ))}
      </ul>
      {sections.map((section) => (
        <div key={section.label}>
          <p className="cc-sidebar-label">{section.label}</p>
          <ul className="nav flex-column gap-1 list-unstyled mb-0">
            {section.items.map((item) => (
              <li key={item.to}>
                <ShellNavLink item={item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
