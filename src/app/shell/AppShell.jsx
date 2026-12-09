import { Outlet } from 'react-router-dom';
import CoastCirclesLogo from '../../components/brand/CoastCirclesLogo';
import { SideNav } from './SideNav';
import BottomNav from './BottomNav';
import { TopBar } from './TopBar';
import { Link } from 'react-router-dom';

// One reusable shell for every authenticated area. Mobile: compact top bar, bottom navigation (Member only).
// Desktop: persistent sidebar and a wide content region. Organiser and admin variants reuse it with their own
// items and styling (spec 17.3, 17.6, 17.7).
export default function AppShell({ area, areaLabel, homeTo, sideItems, sideSections = [], bottomItems, showBell = false, actions }) {
  const allMobileItems = [...sideItems, ...sideSections.flatMap((section) => section.items)];

  return (
    <div className={`cc-shell cc-${area}`}>
      <div className="d-lg-flex">
        <aside className="cc-sidebar d-none d-lg-flex flex-column" aria-label={`${areaLabel} sidebar`}>
          <div className="p-3 border-bottom">
            <Link to={homeTo} className="text-decoration-none text-reset d-inline-flex" aria-label="CoastCircles home">
              <CoastCirclesLogo />
            </Link>
          </div>
          <div className="pt-3 flex-grow-1">
            <SideNav areaLabel={areaLabel} items={sideItems} sections={sideSections} />
          </div>
        </aside>

        <div className="flex-grow-1 min-w-0 d-flex flex-column">
          <TopBar
            brand={{ label: 'CoastCircles', to: homeTo, logo: <CoastCirclesLogo showWordmark={false} /> }}
            areaLabel={areaLabel}
            menuItems={allMobileItems}
            showBell={showBell}
            actions={actions}
          />
          <main id="main-content" tabIndex={-1} className="flex-grow-1">
            <Outlet />
          </main>
        </div>
      </div>

      {bottomItems && <BottomNav items={bottomItems} />}
    </div>
  );
}
