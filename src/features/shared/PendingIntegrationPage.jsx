import PageContainer from '../../components/ui/PageContainer';
import Alert from '../../components/ui/Alert';

// Shared placeholder for every navigation destination whose feature is not yet integrated.
// It never looks completed: no working actions, and it states that integration is pending (spec 17.20, 17.24).
export default function PendingIntegrationPage({ title, eyebrow, description }) {
  return (
    <PageContainer title={title} eyebrow={eyebrow}>
      <Alert kind="info" title="Pending integration">
        {description ??
          'This screen is part of the approved navigation and is shown as a prototype. Its data and actions will be connected when the CoastCircles API is available. Nothing on this screen has been completed.'}
      </Alert>
    </PageContainer>
  );
}
