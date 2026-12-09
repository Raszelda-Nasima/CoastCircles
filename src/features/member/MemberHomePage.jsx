import { Link } from 'react-router-dom';
import PageContainer from '../../components/ui/PageContainer';
import { Card } from '../../components/ui';
import Icon from '../../components/ui/Icon';
import { useUser } from '../../auth/UserContext';

export default function MemberHomePage() {
  const user = useUser();
  const quickLinks = [
    { to: '/app/explore', icon: 'compass', title: 'Explore Circles', text: 'Find communities near you.' },
    { to: '/app/my-circles', icon: 'people', title: 'My Circles', text: 'Circles you belong to.' },
    { to: '/app/activities', icon: 'calendar-event', title: 'Activities', text: 'Upcoming things to join.' },
    { to: '/app/community-moments', icon: 'images', title: 'Community Moments', text: 'Recent photos from the community.' },
  ];

  return (
    <PageContainer title={`Welcome back, ${user.displayName}`} eyebrow="Home">
      <div className="row g-3 g-md-4">
        {quickLinks.map((link) => (
          <div key={link.to} className="col-6 col-lg-3">
            <Link to={link.to} className="text-decoration-none text-reset d-block h-100">
              <Card interactive>
                <Icon name={link.icon} className="fs-3 text-secondary-emphasis" />
                <h2 className="h6 mt-2 mb-1">{link.title}</h2>
                <p className="small text-muted mb-0">{link.text}</p>
              </Card>
            </Link>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
