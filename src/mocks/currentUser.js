// Mock personas for Phase 1. Replace with the authenticated user from the API once auth is integrated.
// Switch `currentUser` below to test other access levels.
export const personas = {
  member: {
    id: 'mock-member',
    displayName: 'Sample Member',
    roles: ['member'],
    organiserAppointments: [],
    unreadNotifications: 3,
  },
  organiser: {
    id: 'mock-organiser',
    displayName: 'Sample Organiser',
    roles: ['member'],
    organiserAppointments: [
      { circleId: 'circle-swakopmund-walkers', circleName: 'Swakopmund Sunrise Walkers', status: 'active' },
    ],
    unreadNotifications: 3,
  },
  administrator: {
    id: 'mock-admin',
    displayName: 'Sample Administrator',
    roles: ['member', 'administrator'],
    organiserAppointments: [],
    unreadNotifications: 1,
  },
};

export const currentUser = personas.organiser;
