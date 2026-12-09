import { useState } from 'react';
import PageContainer from '../../components/ui/PageContainer';
import TextField from '../../components/ui/TextField';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import { Card } from '../../components/ui';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Prototype auth forms: client-side validation only. Submission is not connected, and the UI says so.
function AuthForm({ title, fields, submitLabel, footer }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    fields.forEach((field) => {
      const value = (values[field.name] ?? '').trim();
      if (field.required && !value) nextErrors[field.name] = `${field.label} is required.`;
      else if (field.type === 'email' && value && !EMAIL_PATTERN.test(value)) nextErrors[field.name] = 'Enter a valid email address.';
      else if (field.minLength && value && value.length < field.minLength) nextErrors[field.name] = `${field.label} must be at least ${field.minLength} characters.`;
    });
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  return (
    <PageContainer title={title}>
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <Card as="section">
            {submitted && (
              <div className="mb-3">
                <Alert kind="warning" title="Prototype only">
                  Sign-in and account creation are pending integration. You have not been signed in and no account was created.
                </Alert>
              </div>
            )}
            <form noValidate onSubmit={handleSubmit}>
              {fields.map((field) => (
                <TextField
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  hint={field.hint}
                  error={errors[field.name]}
                  value={values[field.name] ?? ''}
                  onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.value }))}
                />
              ))}
              <Button type="submit" className="w-100 mt-2">
                {submitLabel}
              </Button>
            </form>
            {footer && <div className="mt-3 small text-muted">{footer}</div>}
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}

export function LoginPage() {
  return (
    <AuthForm
      title="Log in"
      submitLabel="Log in"
      fields={[
        { name: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
        { name: 'password', label: 'Password', type: 'password', required: true, autoComplete: 'current-password' },
      ]}
      footer="New to CoastCircles? Create an account from the Sign Up page."
    />
  );
}

export function SignUpPage() {
  return (
    <AuthForm
      title="Create your account"
      submitLabel="Create account"
      fields={[
        { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
        { name: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
        { name: 'password', label: 'Password', type: 'password', required: true, minLength: 8, hint: 'At least 8 characters.', autoComplete: 'new-password' },
      ]}
      footer="Already have an account? Log in instead."
    />
  );
}
