import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';
import { personas } from '../../mocks/currentUser';
import { ADMIN_NAV, MEMBER_BOTTOM_NAV, MEMBER_SIDEBAR_NAV, ORGANISER_NAV, PUBLIC_NAV } from '../../navigation/navConfig';

describe('navigation destinations', () => {
  it.each(PUBLIC_NAV.map((item) => [item.label, item.to]))('renders public destination %s (%s)', (label, to) => {
    renderApp(to, personas.member);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Page not found' })).not.toBeInTheDocument();
  });

  it.each(MEMBER_SIDEBAR_NAV.map((item) => [item.label, item.to]))('renders member destination %s (%s)', (label, to) => {
    renderApp(to, personas.member);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Page not found' })).not.toBeInTheDocument();
  });

  it.each(ORGANISER_NAV.map((item) => [item.label, item.to]))('renders organiser destination %s (%s)', (label, to) => {
    renderApp(to, personas.organiser);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it.each(ADMIN_NAV.map((item) => [item.label, item.to]))('renders administrator destination %s (%s)', (label, to) => {
    renderApp(to, personas.administrator);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});

describe('member shell', () => {
  it('shows a five-item mobile bottom navigation', () => {
    renderApp('/app/home', personas.member);
    const bottomNav = screen.getByRole('navigation', { name: 'Primary mobile navigation' });
    expect(within(bottomNav).getAllByRole('link')).toHaveLength(MEMBER_BOTTOM_NAV.length);
    expect(MEMBER_BOTTOM_NAV).toHaveLength(5);
  });

  it('shows the nine-item desktop sidebar with an active state', () => {
    renderApp('/app/activities', personas.member);
    const sidebar = screen.getByRole('navigation', { name: 'Member navigation' });
    expect(within(sidebar).getAllByRole('link')).toHaveLength(MEMBER_SIDEBAR_NAV.length);
    expect(within(sidebar).getByRole('link', { name: /Activities/ })).toHaveAttribute('aria-current', 'page');
  });

  it('shows the notification icon with the unread count', async () => {
    renderApp('/app/home', personas.member);
    expect(await screen.findByRole('link', { name: 'Notifications, 3 unread' })).toBeInTheDocument();
  });

  it('hides organiser and administrator entries from a plain member', () => {
    renderApp('/app/home', personas.member);
    expect(screen.queryByRole('link', { name: 'Organiser area' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Administration' })).not.toBeInTheDocument();
  });
});

describe('role-based access', () => {
  it('blocks the organiser area for a member without an active appointment', () => {
    renderApp('/organiser', personas.member);
    expect(screen.getByRole('heading', { name: 'Organiser access required' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Organiser navigation' })).not.toBeInTheDocument();
  });

  it('blocks the administration area for a non-administrator', () => {
    renderApp('/admin', personas.organiser);
    expect(screen.getByRole('heading', { name: 'Administrator access required' })).toBeInTheDocument();
  });

  it('offers the organiser area only to users with an active appointment', () => {
    renderApp('/app/home', personas.organiser);
    expect(screen.getByRole('link', { name: 'Organiser area' })).toBeInTheDocument();
  });
});

describe('fallbacks', () => {
  it('marks unintegrated screens as pending integration, never as completed', () => {
    renderApp('/app/activities', personas.member);
    expect(screen.getByText('Pending integration')).toBeInTheDocument();
  });

  it('shows a not-found page for unknown routes', () => {
    renderApp('/does-not-exist', personas.member);
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
