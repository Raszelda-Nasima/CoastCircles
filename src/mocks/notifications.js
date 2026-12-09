// Mock notification data. Kept separate from services so the API can replace it without touching components.
export const mockNotifications = [
  { id: 'n-1', title: 'Your membership request was approved', body: 'Welcome to Swakopmund Sunrise Walkers.', read: false, to: '/app/my-circles' },
  { id: 'n-2', title: 'Beach clean-up reminder', body: 'Saturday 07:30 at Mole Beach. Bring gloves.', read: false, to: '/app/activities' },
  { id: 'n-3', title: 'New Community Moment', body: 'A photo from last week was shared in Walvis Bay.', read: false, to: '/app/community-moments' },
  { id: 'n-4', title: 'Review reminder', body: 'You can share feedback on your last activity.', read: true, to: '/app/my-participation' },
];
