import { useNavigate } from 'react-router-dom';
import PageContainer from '../../components/ui/PageContainer';
import Alert from '../../components/ui/Alert';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui';
import { useUser } from '../../auth/UserContext';

// Logout ends the mock session and returns to the public area (spec 17.20).
export default function ProfilePage() {
  const user = useUser();
  const navigate = useNavigate();

  return (
    <PageContainer title="Profile" eyebrow="Your account">
      <Alert kind="info" title="Pending integration">
        Profile editing is pending integration. Signed in as {user.displayName} (prototype session).
      </Alert>
      <Card className="mt-4">
        <h2 className="h6">Session</h2>
        <p className="text-muted small">Logging out clears this prototype session and returns you to the public site.</p>
        <Button variant="danger" onClick={() => navigate('/')}>
          Log out
        </Button>
      </Card>
    </PageContainer>
  );
}
