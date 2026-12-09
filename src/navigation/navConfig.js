// Single source of truth for every navigation area. The shell, the router and the tests all read from here,
// so a nav item cannot exist without a route (spec 17.5-17.7, 17.24).

export const PUBLIC_NAV = [
  { to: '/', label: 'Home', icon: 'house' },
  { to: '/explore', label: 'Explore', icon: 'compass' },
  { to: '/community-moments', label: 'Community Moments', icon: 'images' },
  { to: '/about', label: 'About', icon: 'info-circle' },
];

export const MEMBER_SIDEBAR_NAV = [
  { to: '/app/home', label: 'Home', icon: 'house' },
  { to: '/app/explore', label: 'Explore Circles', icon: 'compass' },
  { to: '/app/activities', label: 'Activities', icon: 'calendar-event' },
  { to: '/app/community-moments', label: 'Community Moments', icon: 'images' },
  { to: '/app/my-circles', label: 'My Circles', icon: 'people' },
  { to: '/app/my-participation', label: 'My Participation', icon: 'check2-square' },
  { to: '/app/notifications', label: 'Notifications', icon: 'bell' },
  { to: '/app/profile', label: 'Profile', icon: 'person-circle' },
  { to: '/app/settings', label: 'Settings', icon: 'gear' },
];

// Mobile bottom navigation: exactly five items (spec 17.5, Phase 1 item 7).
export const MEMBER_BOTTOM_NAV = [
  { to: '/app/home', label: 'Home', icon: 'house' },
  { to: '/app/explore', label: 'Explore', icon: 'compass' },
  { to: '/app/community-moments', label: 'Community Moments', icon: 'images' },
  { to: '/app/my-circles', label: 'My Circles', icon: 'people' },
  { to: '/app/profile', label: 'Profile', icon: 'person-circle' },
];

export const ORGANISER_NAV = [
  { to: '/organiser', label: 'Organiser Dashboard', icon: 'speedometer2', end: true },
  { to: '/organiser/circles', label: 'My Managed Circles', icon: 'people' },
  { to: '/organiser/activities', label: 'Activities Management', icon: 'calendar-event' },
  { to: '/organiser/participants', label: 'Participants', icon: 'person-check' },
  { to: '/organiser/announcements', label: 'Announcements', icon: 'megaphone' },
  { to: '/organiser/reviews', label: 'Reviews and Feedback', icon: 'chat-square-text' },
  { to: '/organiser/metrics', label: 'Circle Metrics', icon: 'bar-chart' },
  { to: '/organiser/profile', label: 'Organiser Profile', icon: 'person-badge' },
];

export const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: 'grid-1x2', end: true },
  { to: '/admin/circle-applications', label: 'Circle Applications', icon: 'file-earmark-text' },
  { to: '/admin/organiser-applications', label: 'Organiser Applications', icon: 'person-plus' },
  { to: '/admin/organiser-management', label: 'Organiser Management', icon: 'person-gear' },
  { to: '/admin/members', label: 'Members', icon: 'people-fill' },
  { to: '/admin/activities', label: 'Activities', icon: 'calendar-check' },
  { to: '/admin/reports', label: 'Reports and Moderation', icon: 'flag' },
  { to: '/admin/announcements', label: 'Announcements', icon: 'megaphone-fill' },
  { to: '/admin/metrics', label: 'Metrics and Analytics', icon: 'graph-up' },
  { to: '/admin/audit', label: 'Audit History', icon: 'clock-history' },
  { to: '/admin/settings', label: 'Platform Settings', icon: 'sliders' },
];

// Every destination the shell links to, as one list for route generation and tests.
export const ALL_NAV_ITEMS = [
  ...PUBLIC_NAV,
  ...MEMBER_SIDEBAR_NAV,
  ...MEMBER_BOTTOM_NAV,
  ...ORGANISER_NAV,
  ...ADMIN_NAV,
];
