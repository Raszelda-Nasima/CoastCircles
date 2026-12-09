import { ShellNavLink } from './SideNav';

// Five-item persistent mobile bottom navigation (spec 17.5). Shown below the lg breakpoint only.
export default function BottomNav({ items }) {
  return (
    <nav className="cc-bottom-nav d-lg-none" aria-label="Primary mobile navigation">
      <ul className="nav h-100 flex-nowrap list-unstyled m-0">
        {items.map((item) => (
          <li key={item.to} className="d-flex flex-grow-1">
            <ShellNavLink item={item} className="w-100" />
          </li>
        ))}
      </ul>
    </nav>
  );
}
