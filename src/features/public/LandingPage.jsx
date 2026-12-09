import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon';
import { Card } from '../../components/ui';

export default function LandingPage() {
  return (
    <div className="cc-page">
      <section className="cc-hero p-4 p-md-5 mb-5" aria-labelledby="landing-title">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <p className="text-uppercase small fw-semibold mb-2 opacity-75">Swakopmund · Walvis Bay</p>
            <h1 id="landing-title" className="display-6 fw-bold mb-3">
              Find your people. Join real activities on the Namibian coast.
            </h1>
            <p className="lead mb-4 opacity-90">
              CoastCircles connects residents and visitors through local Circles, organised activities and shared community moments.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-2">
              <Link to="/explore" className="btn btn-light btn-lg cc-touch">Explore Circles</Link>
              <Link to="/signup" className="btn btn-outline-light btn-lg cc-touch">Create an account</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-title">
        <h2 id="how-title" className="h4 mb-3">How CoastCircles works</h2>
        <div className="row g-3 g-md-4">
          {[
            { icon: 'compass', title: 'Discover Circles', text: 'Find local communities that match your interests.', to: '/explore' },
            { icon: 'calendar-event', title: 'Join activities', text: 'Take part in organised, in-person experiences.', to: '/explore' },
            { icon: 'images', title: 'Share moments', text: 'See photos from community activities in Community Moments.', to: '/community-moments' },
          ].map((item) => (
            <div key={item.title} className="col-12 col-md-4">
              <Card as="article">
                <Icon name={item.icon} className="fs-3 text-secondary-emphasis" />
                <h3 className="h5 mt-2">{item.title}</h3>
                <p className="text-muted mb-3">{item.text}</p>
                <Link to={item.to} className="fw-semibold">
                  Learn more
                </Link>
              </Card>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
