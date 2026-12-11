// Mock data ported from the Figma Make export. Components never import this file directly;
// they go through src/services so the ASP.NET Core API can replace it without UI changes.

export type Tone = 'sand' | 'clay' | 'lagoon' | 'walk' | 'create' | 'games'

export interface Activity {
  id: string
  title: string
  date: string
  time: string
  place: string
  town: string
  circle: string
  spots: string
  tone: Tone
}

export interface Circle {
  id: string
  name: string
  category: string
  members: number
  description: string
  tone: Tone
  town: string
  organiser: string
}

export interface Moment {
  id: string
  reviewer: string
  activity: string
  circle: string
  rating: number
  excerpt: string
  position: number
  town: string
  date: string
}

export const activities: Activity[] = [
  { id: 'sunrise-beach-walk', title: 'Sunrise Beach Walk', date: 'Sat, 14 Sep', time: '07:00', place: 'Mole Beach', town: 'Swakopmund', circle: 'Coastal Walkers', spots: '8 spots left', tone: 'sand' },
  { id: 'beginner-pottery-evening', title: 'Beginner Pottery Evening', date: 'Tue, 17 Sep', time: '18:00', place: 'The Project Room', town: 'Swakopmund', circle: 'Creative Coast', spots: '3 spots left', tone: 'clay' },
  { id: 'lagoon-birding-morning', title: 'Lagoon Birding Morning', date: 'Sun, 22 Sep', time: '08:30', place: 'Walvis Bay Lagoon', town: 'Walvis Bay', circle: 'Birds of the Coast', spots: 'Open', tone: 'lagoon' },
]

export const activityDescriptions: Record<string, { summary: string; expectations: string }> = {
  'sunrise-beach-walk': {
    summary: 'Start the weekend with an easy-paced walk along the beach, followed by coffee for anyone who wants to stay.',
    expectations: 'A relaxed 4 km route on firm sand. Wear comfortable shoes and bring water. We keep the pace conversational and nobody gets left behind.',
  },
  'beginner-pottery-evening': {
    summary: 'Spend an evening learning to shape clay by hand in a small, beginner-friendly workshop.',
    expectations: 'No pottery experience is needed. Wear clothes you don’t mind getting dusty and plan to arrive a few minutes early.',
  },
  'lagoon-birding-morning': {
    summary: 'Take a slow walk along the Walvis Bay Lagoon and look for flamingos and other coastal birds.',
    expectations: 'Bring water, a hat and binoculars if you have them. We’ll pause regularly to watch the birds from a distance.',
  },
}

export const circles: Circle[] = [
  { id: 'coastal-walkers', name: 'Coastal Walkers', category: 'Outdoors', members: 128, description: 'Easy-going walks, fresh air and good company along the coast.', tone: 'walk', town: 'Swakopmund', organiser: 'Sarah K.' },
  { id: 'creative-coast', name: 'Creative Coast', category: 'Arts & crafts', members: 84, description: 'A friendly space to make, learn and share creative skills.', tone: 'create', town: 'Swakopmund', organiser: 'Tulela A.' },
  { id: 'board-games-bay', name: 'Board Games Bay', category: 'Games', members: 61, description: 'Casual game nights for newcomers and seasoned players alike.', tone: 'games', town: 'Walvis Bay', organiser: 'Nadia S.' },
]

// Community Moments: public reviews from attended activities. `position` selects one panel of community-moments.png.
export const moments: Moment[] = [
  { id: 'lagoon-picnic-morning', reviewer: 'Leah M.', activity: 'Lagoon Picnic Morning', circle: 'Walvis Bay Weekenders', rating: 5, excerpt: 'A beautiful, easy-going morning. I came alone and left with weekend plans.', position: 0, town: 'Walvis Bay', date: '2025-08-24' },
  { id: 'dunes-through-a-lens', reviewer: 'Jonas K.', activity: 'Dunes Through a Lens', circle: 'Coastal Shutter Club', rating: 5, excerpt: 'Patient guidance, incredible light and a group that made every beginner feel welcome.', position: 1, town: 'Swakopmund', date: '2025-08-22' },
  { id: 'friday-board-games', reviewer: 'Nadia S.', activity: 'Friday Board Games', circle: 'Board Games Bay', rating: 4, excerpt: 'The perfect low-pressure way to meet people after moving to the coast.', position: 2, town: 'Walvis Bay', date: '2025-08-15' },
  { id: 'atlantic-beginners-fitness', reviewer: 'Martha A.', activity: 'Atlantic Beginners Fitness', circle: 'Move Together', rating: 5, excerpt: 'Supportive, energising and genuinely beginner-friendly. I will be back next week.', position: 3, town: 'Swakopmund', date: '2025-08-10' },
]

export const notifications = [
  { id: 'n-1', title: 'Saturday route update', body: 'Coastal Walkers posted an announcement.', time: '18 minutes ago', unread: true, to: 'Circle Details' },
  { id: 'n-2', title: 'You’re confirmed', body: 'Your place at Sunset Kayak is confirmed.', time: 'Yesterday', unread: false, to: 'Activity Details' },
]

export const memberInterests = ['Outdoor walks', 'Creative arts', 'Wellness', 'Food & culture']

export const workspaceContent = {
  Organiser: {
    id: 'ORG-01',
    title: 'Organiser workspace',
    intro: 'Manage the communities and activities you are authorised to organise. You can hold active appointments in up to three Circles.',
    stats: [['2', 'Managed circles'], ['4', 'Upcoming activities'], ['7', 'Requests to review'], ['86%', 'Repeat participation']] as [string, string][],
    actions: [
      ['Managed circles', '2 active appointments', 'Managed Circles'],
      ['Managed activities', 'Circle and standalone activities', 'Managed Activities'],
      ['Create activity', 'Publish a new gathering', 'Create Activity'],
      ['Record attendance', 'Enable participant reviews', 'Record Attendance'],
      ['Announcements', 'Keep participants informed', 'Create Announcement'],
      ['Activity analytics', 'Participation and review trends', 'Analytics'],
    ] as [string, string, string][],
    recent: [
      ['Sunrise Beach Walk', '3 participation requests', 'Pending'],
      ['Creative Coast Workshop', 'Attendance not recorded', 'Action needed'],
      ['Lagoon Birding Morning', '14 confirmed participants', 'Active'],
    ] as [string, string, string][],
  },
  Moderator: {
    id: 'MOD-01',
    title: 'Moderation workspace',
    intro: 'Review reports consistently and keep community participation safe.',
    stats: [['2', 'Critical cases'], ['5', 'High priority'], ['11', 'Assigned to you'], ['28', 'Open cases']] as [string, string][],
    actions: [
      ['Shared moderation queue', 'All unassigned and active cases', 'Moderation Queue'],
      ['Assigned cases', 'Cases currently owned by you', 'Moderation Queue'],
      ['Critical cases', 'Immediate attention required', 'Case Details'],
      ['Escalated cases', 'Awaiting administrator input', 'Case Details'],
    ] as [string, string, string][],
    recent: [
      ['CASE-1048', 'Dangerous activity report', 'Critical'],
      ['CASE-1041', 'Harassment or threats', 'High'],
      ['CASE-1039', 'Inappropriate content', 'Normal'],
    ] as [string, string, string][],
  },
  Administrator: {
    id: 'ADM-01',
    title: 'Administration workspace',
    intro: 'Platform operations, approvals and oversight in one place.',
    stats: [['8', 'Organiser applications'], ['3', 'Circle approvals'], ['2', 'Critical cases'], ['1,284', 'Active members']] as [string, string][],
    actions: [
      ['Organiser applications', 'Review submitted applications', 'Application Review'],
      ['Circle approvals', 'Pending circles remain private', 'Circle Approvals'],
      ['Organiser appointments', 'Maximum three active appointments', 'Appointments'],
      ['Restrictions', 'Active and expired controls', 'Restrictions'],
      ['Moderation oversight', 'All cases and assignments', 'Moderation Queue'],
      ['Platform analytics', 'Participation across both towns', 'Analytics'],
    ] as [string, string, string][],
    recent: [
      ['CC-0042', 'Circle approval · Dune Runners', 'Pending'],
      ['OA-0184', 'Organiser application · T. Amutenya', 'Review'],
      ['CASE-1048', 'Critical moderation case', 'Escalated'],
    ] as [string, string, string][],
  },
}

// Management list rows for organiser and administrator screens, keyed by screen name.
export const managementRows: Record<string, { id: string; title: string; subtitle: string; status: string }[]> = {
  'Managed Circles': [
    { id: 'coastal-walkers', title: 'Coastal Walkers', subtitle: 'Swakopmund · 128 members', status: 'Active' },
    { id: 'creative-coast', title: 'Creative Coast', subtitle: 'Swakopmund · 84 members', status: 'Active' },
  ],
  'Managed Activities': activities.map((item) => ({ id: item.id, title: item.title, subtitle: `${item.date} · ${item.place}`, status: 'Active' })),
  'Activity Management': activities.map((item) => ({ id: item.id, title: item.title, subtitle: `${item.date} · ${item.place}`, status: 'Active' })),
  'Circle Approvals': [
    { id: 'dune-runners', title: 'Dune Runners', subtitle: 'Circle approval · Submitted 6 September', status: 'Pending' },
    { id: 'ocean-makers', title: 'Ocean Makers', subtitle: 'Circle approval · Submitted 5 September', status: 'Pending' },
  ],
  'Application Review': [
    { id: 'tulela-amutenya', title: 'Tulela Amutenya', subtitle: 'Organiser application · Submitted 4 September', status: 'Pending' },
    { id: 'kite-community', title: 'Kite Community', subtitle: 'Organiser application · Submitted 3 September', status: 'Pending' },
  ],
  Appointments: [
    { id: 'sarah-k', title: 'Sarah K.', subtitle: 'Coastal Walkers · Active appointment', status: 'Active' },
    { id: 'nadia-s', title: 'Nadia S.', subtitle: 'Board Games Bay · Active appointment', status: 'Active' },
  ],
  'Moderation Queue': [
    { id: 'CASE-1048', title: 'Dangerous activity arrangements', subtitle: 'Reported today · Unassigned', status: 'Critical' },
    { id: 'CASE-1041', title: 'Harassment report', subtitle: 'Reported yesterday · Assigned', status: 'High' },
    { id: 'CASE-1039', title: 'Suspected scam', subtitle: 'Reported 6 September · Unassigned', status: 'Normal' },
  ],
  Members: [
    { id: 'alex-jacobs', title: 'Alex Jacobs', subtitle: 'Swakopmund · Member', status: 'Active' },
    { id: 'leah-m', title: 'Leah M.', subtitle: 'Walvis Bay · Member', status: 'Active' },
  ],
  Activities: [
    { id: 'sunrise-beach-walk', title: 'Sunrise Beach Walk', subtitle: 'Coastal Walkers · Sat 14 Sep', status: 'Active' },
    { id: 'dune-trail-meetup', title: 'Dune Trail Meetup', subtitle: 'Swakopmund · Under review', status: 'Restricted' },
  ],
  'Audit History': [
    { id: 'AUD-2201', title: 'Organiser appointment approved', subtitle: 'Administrator · 4 September', status: 'Recorded' },
    { id: 'AUD-2198', title: 'Review visibility changed', subtitle: 'Administrator · 3 September', status: 'Recorded' },
  ],
  'Platform Settings': [
    { id: 'review-eligibility', title: 'Review eligibility', subtitle: 'Reviews require recorded attendance', status: 'Enabled' },
    { id: 'organiser-limit', title: 'Organiser limit', subtitle: 'Maximum three active Circles per organiser', status: 'Enabled' },
  ],
}

export const caseDetail = {
  id: 'CASE-1048',
  priority: 'Critical priority',
  title: 'Unsafe arrangements at a public activity',
  reported: 'Reported today at 09:14',
  description: 'The meeting location changed to an isolated area shortly before the event. Several participants received conflicting instructions.',
  relatedTitle: 'Dune Trail Meetup',
  relatedKind: 'Activity · Swakopmund',
  evidence: 2,
}

export const applicationDetail = {
  id: 'dune-runners',
  title: 'Dune Runners',
  kind: 'Circle approval · Submitted 6 September',
  town: 'Swakopmund',
  category: 'Outdoor fitness',
  verification: 'Identity checks complete',
  history: 'No previous restrictions',
  statement: 'We want to run welcoming beginner groups with clear routes, responsible pacing and safe meeting points.',
}

export const analyticsData = {
  stats: [
    ['1,284', 'Active members', '+8.2% this month'],
    ['68%', 'Attendance rate', 'Across 94 activities'],
    ['41%', 'Repeat participation', '30-day return rate'],
    ['312', 'Verified reviews', '82% public visibility'],
  ] as [string, string, string][],
  months: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
  values: [42, 55, 48, 68, 72, 86],
}

export const attendanceRoster = ['Alex Jacobs', 'Leah M.', 'Johannes K.', 'Nadia S.']

export const attendanceHistory = [
  { id: 'dunes-through-a-lens', title: 'Dunes Through a Lens', date: '22 August', circle: 'Coastal Shutter Club', state: 'recorded' as const },
  { id: 'harbour-food-walk', title: 'Harbour Food Walk', date: '17 August', circle: 'Walvis Bay Food Club', state: 'awaiting' as const },
  { id: 'lagoon-picnic-morning', title: 'Lagoon Picnic Morning', date: '9 August', circle: 'Walvis Bay Weekenders', state: 'submitted' as const },
]

export const participation = {
  Upcoming: [{ title: 'Sunset Kayak at Walvis Bay Lagoon', date: '14 SEP', status: 'Confirmed', detail: 'Saturday · 07:00 · Walvis Bay Lagoon' }],
  Pending: [{ title: 'Beginner Pottery Evening', date: '17 SEP', status: 'Request pending', detail: 'Tuesday · 18:00 · The Project Room' }],
  Past: [{ title: 'Dunes Through a Lens', date: '22 AUG', status: 'Attendance recorded', detail: 'Completed · Attendance verified' }],
}

export const reportCategories = ['Dangerous activity', 'Harassment or threats', 'Fraud or scams', 'Unsafe arrangements', 'Inappropriate content', 'Other violation']
