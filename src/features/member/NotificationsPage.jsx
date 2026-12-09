import { Link } from 'react-router-dom';
import PageContainer from '../../components/ui/PageContainer';
import Badge from '../../components/ui/Badge';
import { Card, EmptyState, ErrorState, LoadingState } from '../../components/ui';
import useAsync from '../../hooks/useAsync';
import { getNotifications } from '../../services/notificationService';

// Data-driven screen demonstrating loading, error (with retry), empty and loaded states (spec 17.21).
export default function NotificationsPage() {
  const { status, data, retry } = useAsync(getNotifications, []);

  return (
    <PageContainer title="Notifications" eyebrow="Activity">
      {status === 'loading' && <LoadingState label="Loading notifications" />}

      {status === 'error' && <ErrorState title="Notifications could not be loaded" onRetry={retry} />}

      {status === 'success' && data.length === 0 && (
        <Card>
          <EmptyState icon="bell" title="No notifications yet">
            Updates about your Circles, activities and reviews will appear here.
          </EmptyState>
        </Card>
      )}

      {status === 'success' && data.length > 0 && (
        <ul className="list-unstyled d-grid gap-3 mb-0">
          {data.map((notification) => (
            <li key={notification.id}>
              <Link to={notification.to} className="text-decoration-none text-reset d-block">
                <Card interactive>
                  <div className="d-flex flex-column flex-sm-row justify-content-between gap-2">
                    <h2 className="h6 mb-1">{notification.title}</h2>
                    {notification.read ? <Badge tone="neutral">Read</Badge> : <Badge tone="info">Unread</Badge>}
                  </div>
                  <p className="text-muted small mb-0">{notification.body}</p>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageContainer>
  );
}
