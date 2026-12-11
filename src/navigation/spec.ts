// Navigation names and role rules from the CoastCircles spec (sections 9, 10 and 17), used by the app and tested.

export const ROLES = ['Member', 'Organiser', 'Moderator', 'Administrator'] as const;

// Organisers may hold active appointments in at most three Circles (spec 10.3).
export const MAX_ORGANISER_APPOINTMENTS = 3;

export function canHoldAnotherAppointment(activeAppointments: number): boolean {
  return activeAppointments < MAX_ORGANISER_APPOINTMENTS;
}

// Member mobile bottom navigation: exactly these five items, in this order.
export const MEMBER_NAV: { label: string; icon: string }[] = [
  { label: 'Home', icon: 'home' },
  { label: 'Explore', icon: 'compass' },
  { label: 'Community Moments', icon: 'spark' },
  { label: 'My Circles', icon: 'calendar' },
  { label: 'Profile', icon: 'user' },
];

// Administrator navigation: the full spec list. `page` is the screen it opens.
export const ADMIN_NAV: { label: string; icon: string; page: string }[] = [
  { label: 'Overview', icon: 'home', page: 'Administrator' },
  { label: 'Circle Applications', icon: 'users', page: 'Circle Approvals' },
  { label: 'Organiser Applications', icon: 'user', page: 'Organiser Applications' },
  { label: 'Organiser Management', icon: 'shield', page: 'Appointments' },
  { label: 'Members', icon: 'users', page: 'Members' },
  { label: 'Activities', icon: 'calendar', page: 'Activities' },
  { label: 'Reports and Moderation', icon: 'shield', page: 'Moderation Queue' },
  { label: 'Announcements', icon: 'bell', page: 'Create Announcement' },
  { label: 'Metrics and Analytics', icon: 'spark', page: 'Analytics' },
  { label: 'Audit History', icon: 'clock', page: 'Audit History' },
  { label: 'Platform Settings', icon: 'settings', page: 'Platform Settings' },
];
