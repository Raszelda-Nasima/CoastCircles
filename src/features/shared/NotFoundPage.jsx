import { Link } from 'react-router-dom';
import PageContainer from '../../components/ui/PageContainer';
import { Card } from '../../components/ui';
import Icon from '../../components/ui/Icon';

export default function NotFoundPage() {
  return (
    <PageContainer title="Page not found">
      <Card>
        <p className="mb-3">The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="btn btn-primary">
          <Icon name="house" className="me-2" />
          Back to CoastCircles
        </Link>
      </Card>
    </PageContainer>
  );
}
