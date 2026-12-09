import PageContainer from '../../components/ui/PageContainer';
import { Card } from '../../components/ui';

export default function AboutPage() {
  return (
    <PageContainer title="About CoastCircles" eyebrow="Our mission">
      <Card as="section">
        <p className="lead">
          To make it easier for people in coastal Namibia to discover communities, participate in local activities, build relationships and create shared experiences.
        </p>
        <p className="mb-0 text-muted">
          CoastCircles starts in Swakopmund and Walvis Bay, two locations served equally. It is a community participation platform, not a social feed: the focus is on joining real activities.
        </p>
      </Card>
    </PageContainer>
  );
}
