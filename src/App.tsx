import { useEffect, useRef, useState } from 'react'
import coastalCommunity from './assets/coastal-community.png'
import { ADMIN_NAV, MEMBER_NAV, canHoldAnotherAppointment } from './navigation/spec'
import communityMoments from './assets/community-moments.png'

type IconName =
  | 'home'
  | 'compass'
  | 'users'
  | 'calendar'
  | 'user'
  | 'bell'
  | 'search'
  | 'pin'
  | 'clock'
  | 'arrow'
  | 'chevron'
  | 'spark'
  | 'settings'
  | 'shield'
  | 'close'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9" /><path d="M9 20v-6h6v6" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
    users: <><path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20" /><circle cx="9" cy="7" r="4" /><path d="M17 11a4 4 0 0 0 0-8M22 20v-1.5a4 4 0 0 0-3-3.7" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    spark: <><path d="m12 3 1.2 4.8L18 9l-4.8 1.2L12 15l-1.2-4.8L6 9l4.8-1.2L12 3Z" /><path d="m19 16 .6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const navItems = MEMBER_NAV.map(item => ({ ...item, icon: item.icon as IconName }))
const memberSideNav: { label: string; page: string; icon: IconName }[] = [
  { label: 'Home', page: 'Home', icon: 'home' },
  { label: 'Explore Circles', page: 'Explore', icon: 'compass' },
  { label: 'Activities', page: 'Explore', icon: 'calendar' },
  { label: 'Community Moments', page: 'Community Moments', icon: 'spark' },
  { label: 'My Circles', page: 'My Circles', icon: 'users' },
  { label: 'My Participation', page: 'My Participation', icon: 'clock' },
  { label: 'Notifications', page: 'Notifications', icon: 'bell' },
  { label: 'Profile', page: 'Profile', icon: 'user' },
  { label: 'Settings', page: 'Settings', icon: 'settings' },
]
const adminNav = ADMIN_NAV.map(item => ({ ...item, icon: item.icon as IconName }))

const activities = [
  { title: 'Sunrise Beach Walk', date: 'Sat, 14 Sep', time: '07:00', place: 'Mole Beach', town: 'Swakopmund', circle: 'Coastal Walkers', spots: '8 spots left', tone: 'sand' },
  { title: 'Beginner Pottery Evening', date: 'Tue, 17 Sep', time: '18:00', place: 'The Project Room', town: 'Swakopmund', circle: 'Creative Coast', spots: '3 spots left', tone: 'clay' },
  { title: 'Lagoon Birding Morning', date: 'Sun, 22 Sep', time: '08:30', place: 'Walvis Bay Lagoon', town: 'Walvis Bay', circle: 'Birds of the Coast', spots: 'Open', tone: 'lagoon' },
]

const circles = [
  { name: 'Coastal Walkers', category: 'Outdoors', members: 128, description: 'Easy-going walks, fresh air and good company along the coast.', tone: 'walk' },
  { name: 'Creative Coast', category: 'Arts & crafts', members: 84, description: 'A friendly space to make, learn and share creative skills.', tone: 'create' },
  { name: 'Board Games Bay', category: 'Games', members: 61, description: 'Casual game nights for newcomers and seasoned players alike.', tone: 'games' },
]

const activityDescriptions: Record<string, [string, string]> = {
  'Sunrise Beach Walk': ['Start the weekend with an easy-paced walk along the beach, followed by coffee for anyone who wants to stay.', 'A relaxed 4 km route on firm sand. Wear comfortable shoes and bring water. We keep the pace conversational and nobody gets left behind.'],
  'Beginner Pottery Evening': ['Spend an evening learning to shape clay by hand in a small, beginner-friendly workshop.', 'No pottery experience is needed. Wear clothes you don’t mind getting dusty and plan to arrive a few minutes early.'],
  'Lagoon Birding Morning': ['Take a slow walk along the Walvis Bay Lagoon and look for flamingos and other coastal birds.', 'Bring water, a hat and binoculars if you have them. We’ll pause regularly to watch the birds from a distance.'],
}

function Logo({ compact = false }: { compact?: boolean }) {
  return <div className="logo" aria-label="CoastCircles home"><span className="logo-mark"><i /><i /><i /></span>{!compact && <span>Coast<span>Circles</span></span>}</div>
}

function ActivityCard({ activity, onJoin }: { activity: typeof activities[0]; onJoin: (title: string) => void }) {
  return (
    <article className="activity-card">
      <div className={`activity-art ${activity.tone}`}>
        <div className="date-tile"><b>{activity.date.split(',')[0]}</b><span>{activity.date.split(' ')[1]}</span></div>
        <span className="availability">{activity.spots}</span>
      </div>
      <div className="activity-body">
        <span className="eyebrow">{activity.circle}</span>
        <h3>{activity.title}</h3>
        <div className="meta"><Icon name="calendar" size={16} />{activity.date} · {activity.time}</div>
        <div className="meta"><Icon name="pin" size={16} />{activity.place}, {activity.town}</div>
        <button className="text-button" onClick={() => onJoin(activity.title)}>View activity <Icon name="arrow" size={16} /></button>
      </div>
    </article>
  )
}

function CircleCard({ circle, onOpen }: { circle: typeof circles[0]; onOpen: (title: string) => void }) {
  return (
    <article className="circle-card">
      <div className={`circle-visual ${circle.tone}`}><Icon name={circle.tone === 'walk' ? 'compass' : circle.tone === 'create' ? 'spark' : 'users'} size={30} /></div>
      <div className="circle-copy">
        <span className="eyebrow">{circle.category}</span>
        <h3>{circle.name}</h3>
        <p>{circle.description}</p>
        <div className="circle-footer"><span><Icon name="users" size={15} /> {circle.members} members</span><button aria-label={`Open ${circle.name}`} onClick={() => onOpen(circle.name)}><Icon name="chevron" size={18} /></button></div>
      </div>
    </article>
  )
}

function Home({ setPage, openActivity, openMoment, town, setTown }: { setPage: Navigate; openActivity: Navigate; openMoment: (index: number) => void; town: string; setTown: (town: string) => void }) {
  return (
    <>
      <section className="welcome">
        <div>
          <label className="location"><Icon name="pin" size={15} /><select className="min-h-8 bg-[var(--navy)] text-sm text-white" aria-label="Home discovery town" value={town} onChange={e => setTown(e.target.value)}>{['Both towns', 'Swakopmund', 'Walvis Bay'].map(item => <option key={item}>{item}</option>)}</select></label>
          <h1>Good afternoon, Alex.</h1>
          <p>There’s something good happening nearby.</p>
        </div>
        <div className="welcome-image"><img src={coastalCommunity} alt="Friends walking together on the beach in Swakopmund" /></div>
      </section>

      <button className="search-box" onClick={() => setPage('Explore')}><Icon name="search" /><span>Explore activities and Circles</span></button>

      <section className="section">
        <div className="section-heading"><div><span className="section-kicker">Picked for you</span><h2>Activities to look forward to</h2></div><button onClick={() => setPage('Explore')}>See all <Icon name="arrow" size={17} /></button></div>
        <div className="activity-grid">{activities.filter(a => town === 'Both towns' || a.town === town).map(a => <ActivityCard key={a.title} activity={a} onJoin={openActivity} />)}</div>
      </section>

      <section className="upcoming-strip">
        <div className="upcoming-icon"><Icon name="calendar" /></div>
        <div><span>Your next activity</span><strong>Sunset Kayak at Walvis Bay Lagoon</strong><small>Tomorrow · 17:30 · Meeting point confirmed</small></div>
        <span className="status confirmed">Confirmed</span>
        <button aria-label="View your upcoming plans" onClick={() => setPage('My Circles')}><Icon name="chevron" /></button>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="section-kicker">Find your people</span><h2>Circles you might like</h2></div><button onClick={() => setPage('Explore')}>Explore circles <Icon name="arrow" size={17} /></button></div>
        <div className="circle-grid">{circles.map((c) => <CircleCard key={c.name} circle={c} onOpen={() => setPage('Circle Details')} />)}</div>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="section-kicker">From activity reviews</span><h2>Community Moments</h2></div><button aria-label="View all Community Moments" onClick={() => setPage('Community Moments')}>View all <Icon name="arrow" size={17} /></button></div>
        <div className="grid grid-cols-2 gap-4">{momentData.slice(0, 2).map(m => <button key={m.activity} className="rounded-xl text-left text-sm font-semibold" onClick={() => openMoment(m.position)}><ReviewPhoto index={m.position} landscape={m.position === 0} thumbnail /><span className="mt-2 block">{m.activity}</span></button>)}</div>
      </section>
    </>
  )
}

function Explore({ open, openActivity }: { open: Navigate; openActivity: Navigate }) {
  const [tab, setTab] = useState<'Activities' | 'Circles'>('Activities')
  const [query, setQuery] = useState('')
  const [town, setTown] = useState('')
  const term = query.trim().toLowerCase()
  const matches = activities.filter(a => (!town || a.town === town) && `${a.title} ${a.circle} ${a.town}`.toLowerCase().includes(term))
  const communities = circles.filter(c => `${c.name} ${c.category}`.toLowerCase().includes(term))
  const count = tab === 'Activities' ? matches.length : communities.length
  return (
    <div className="page">
      <span className="section-kicker">Discover the coast</span>
      <h1>Explore</h1>
      <p className="page-intro">Find something to do, or a community to do it with.</p>
      <div className="segment"><button className={tab === 'Activities' ? 'active' : ''} onClick={() => setTab('Activities')}>Activities</button><button className={tab === 'Circles' ? 'active' : ''} onClick={() => setTab('Circles')}>Circles</button></div>
      <label className="search-box interactive"><Icon name="search" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${tab.toLowerCase()}`} /></label>
      <div className="my-4 flex flex-wrap items-center gap-3 text-sm">{tab === 'Activities' && <label>Town <select className="min-h-11 rounded-lg border border-[var(--line)] bg-white px-2" value={town} onChange={e => setTown(e.target.value)}><option value="">Both towns</option><option>Swakopmund</option><option>Walvis Bay</option></select></label>}{(query || (tab === 'Activities' && town)) && <PrimaryButton kind="secondary" onClick={() => { setQuery(''); setTown('') }}>Clear filters</PrimaryButton>}</div>
      <div className="result-heading"><h2>{tab === 'Activities' ? 'Upcoming activities' : 'Circles near you'}</h2><span role="status">{count} results</span></div>
      {!count ? <EmptyState title="Nothing matches yet" text="Try a different search or reset your filters." action="Reset filters" onAction={() => { setQuery(''); setTown('') }} /> : tab === 'Activities' ? <div className="activity-grid">{matches.map(a => <ActivityCard key={a.title} activity={a} onJoin={openActivity} />)}</div> : <div className="circle-grid">{communities.map(c => <CircleCard key={c.name} circle={c} onOpen={() => open('Circle Details')} />)}</div>}
    </div>
  )
}

function SimplePage({ page, notify }: { page: string; notify: (message: string) => void }) {
  if (page === 'My Circles') return <div className="page"><span className="section-kicker">Your communities</span><h1>My Circles</h1><p className="page-intro">Keep up with the people and interests you care about.</p><div className="notice-card"><Icon name="bell" /><div><b>1 new announcement</b><p>Coastal Walkers shared an update about Saturday’s route.</p></div><button onClick={() => notify('Pending integration: read status is not saved yet.')}>Read</button></div><div className="circle-grid">{circles.slice(0, 2).map(c => <CircleCard key={c.name} circle={c} onOpen={(title) => notify(`${title} opened`)} />)}</div></div>
  if (page === 'My Activities') return <div className="page"><span className="section-kicker">Your plans</span><h1>My Activities</h1><p className="page-intro">Everything you’ve joined, all in one place.</p><div className="segment compact"><button className="active">Upcoming <span>2</span></button><button>Pending <span>1</span></button><button>Past</button></div><div className="activity-list">{activities.slice(0,2).map((a, i) => <div className="list-activity" key={a.title}><div className={`mini-art ${a.tone}`}><b>{i ? '17' : '14'}</b><span>SEP</span></div><div><span className={`status ${i ? 'pending' : 'confirmed'}`}>{i ? 'Request pending' : 'Confirmed'}</span><h3>{a.title}</h3><p>{a.date} · {a.time}</p><p>{a.place}, {a.town}</p></div><button onClick={() => notify(`${a.title} opened`)}><Icon name="chevron" /></button></div>)}</div></div>
  return <div className="page profile-page"><div className="profile-hero"><div className="avatar">A</div><div><span className="section-kicker">Your profile</span><h1>Alex Jacobs</h1><p><Icon name="pin" size={15} /> Swakopmund</p></div><button onClick={() => notify('Pending integration: profile editing is not connected yet.')}>Edit profile</button></div><div className="profile-grid"><section><h2>Interests</h2><div className="interest-list"><span>Outdoor walks</span><span>Creative arts</span><span>Wellness</span><span>Food & culture</span></div></section><section><h2>Settings</h2><button className="settings-row"><Icon name="bell" />Notification preferences<Icon name="chevron" /></button><button className="settings-row"><Icon name="shield" />Privacy & safety<Icon name="chevron" /></button><button className="settings-row"><Icon name="settings" />Account settings<Icon name="chevron" /></button></section><section className="organiser-card"><Icon name="spark" /><div><h2>Bring people together</h2><p>Apply to become a CoastCircles organiser and host activities in your community.</p><button onClick={() => notify('Pending integration: organiser applications are not connected yet.')}>Learn about organising</button></div></section></div></div>
}

type Role = 'Member' | 'Organiser' | 'Moderator' | 'Administrator'
type Navigate = (page: string) => void

const momentData = [
  { reviewer: 'Leah M.', activity: 'Lagoon Picnic Morning', circle: 'Walvis Bay Weekenders', rating: 5, excerpt: 'A beautiful, easy-going morning. I came alone and left with weekend plans.', position: 0 },
  { reviewer: 'Jonas K.', activity: 'Dunes Through a Lens', circle: 'Coastal Shutter Club', rating: 5, excerpt: 'Patient guidance, incredible light and a group that made every beginner feel welcome.', position: 1 },
  { reviewer: 'Nadia S.', activity: 'Friday Board Games', circle: 'Board Games Bay', rating: 4, excerpt: 'The perfect low-pressure way to meet people after moving to the coast.', position: 2 },
  { reviewer: 'Martha A.', activity: 'Atlantic Beginners Fitness', circle: 'Move Together', rating: 5, excerpt: 'Supportive, energising and genuinely beginner-friendly. I will be back next week.', position: 3 },
]

function BackHeader({ id, title, back }: { id: string; title: string; back: () => void }) {
  return <div className="back-header"><button onClick={back} aria-label="Go back">←</button><div><span>{id}</span><h1>{title}</h1></div></div>
}

function PrimaryButton({ children, onClick, kind = 'primary', disabled = false }: { children: React.ReactNode; onClick: () => void; kind?: 'primary' | 'secondary' | 'danger'; disabled?: boolean }) {
  return <button className={`primary-button ${kind}`} onClick={onClick} disabled={disabled}>{children}</button>
}

function PublicLanding({ go, enter }: { go: Navigate; enter: (role: Role) => void }) {
  return <div className="public-site">
    <header className="public-header"><button className="logo-button" onClick={() => go('Landing')}><Logo /></button><nav><button onClick={() => go('Public Explore')}>Explore</button><button onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>How it works</button></nav><div><button className="public-signin" onClick={() => go('Login')}>Sign in</button><button className="public-create" onClick={() => go('Register')}>Create account</button></div></header>
    <main className="public-main">
      <section className="landing-hero"><div className="landing-copy"><span className="section-kicker">Swakopmund & Walvis Bay</span><h1>Find your people.<br />Join something happening.</h1><p>Discover local communities, meet people with shared interests and take part in activities along the Namibian coast.</p><div className="hero-actions"><PrimaryButton onClick={() => go('Public Explore')}>Explore activities</PrimaryButton><PrimaryButton kind="secondary" onClick={() => go('Public Explore')}>Discover circles</PrimaryButton></div><small>No account needed to explore</small></div><div className="landing-photo"><img src={coastalCommunity} alt="Friends walking on the beach near Swakopmund" /><div><b>Something for every kind of curious</b><span>Walks · Arts · Games · Wellness</span></div></div></section>
      <section className="public-section"><div className="section-heading"><div><span className="section-kicker">Happening soon</span><h2>Make plans that feel like you</h2></div><button onClick={() => go('Public Explore')}>See everything <Icon name="arrow" size={17} /></button></div><div className="activity-grid">{activities.map(a => <ActivityCard key={a.title} activity={a} onJoin={() => go('Public Activity')} />)}</div></section>
      <section className="public-section" id="how-it-works"><div className="center-heading"><span className="section-kicker">How it works</span><h2>One small step into something new</h2></div><div className="steps"><article><b>01</b><Icon name="compass" /><h3>Discover</h3><p>Explore activities and circles around your town.</p></article><article><b>02</b><Icon name="users" /><h3>Join</h3><p>Choose a community or request a place at an activity.</p></article><article><b>03</b><Icon name="calendar" /><h3>Participate</h3><p>Show up, meet people and enjoy something real.</p></article></div></section>
      <section className="public-section"><div className="section-heading"><div><span className="section-kicker">From verified activity reviews</span><h2>Community Moments</h2></div><button onClick={() => go('Login')}>Sign in to browse <Icon name="arrow" size={17} /></button></div><div className="moment-preview-grid">{momentData.slice(0,3).map((m,i) => <MomentCard key={m.activity} moment={m} index={i} compact onOpen={() => go('Login')} />)}</div></section>
    </main>
    <footer className="public-footer"><Logo /><p>Real activities. Welcoming communities. Stronger connections.</p><div><button onClick={() => go('Public Explore')}>Explore</button><button onClick={() => go('Register')}>Join CoastCircles</button><button onClick={() => go('Login')}>Privacy</button></div><div className="role-demo"><span>Prototype starting points</span>{(['Member','Organiser','Moderator','Administrator'] as Role[]).map(r => <button key={r} onClick={() => enter(r)}>{r}</button>)}</div></footer>
  </div>
}

function PublicExplore({ go, back }: { go: Navigate; back: () => void }) {
  const [tab, setTab] = useState<'Activities' | 'Circles'>('Activities')
  const [query, setQuery] = useState('')
  return <div className="standalone-page"><header className="public-header"><button className="logo-button" onClick={() => go('Landing')}><Logo /></button><button className="public-signin" onClick={() => go('Login')}>Sign in</button><button className="public-create" onClick={() => go('Register')}>Create account</button></header><main className="wide-page"><BackHeader id="PUB-02" title="Explore the coast" back={back} /><p className="page-intro">Public activities and circles in Swakopmund and Walvis Bay.</p><div className="segment"><button className={tab === 'Activities' ? 'active' : ''} onClick={() => setTab('Activities')}>Activities</button><button className={tab === 'Circles' ? 'active' : ''} onClick={() => setTab('Circles')}>Circles</button></div><label className="search-box interactive"><Icon name="search" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={`Search public ${tab.toLowerCase()}`} /></label><div className="filters"><button className="selected">All towns</button><button>Category</button><button>Upcoming</button></div>{tab === 'Activities' ? <div className="activity-grid">{activities.filter(a => a.title.toLowerCase().includes(query.toLowerCase())).map(a => <ActivityCard key={a.title} activity={a} onJoin={() => go('Public Activity')} />)}</div> : <div className="circle-grid">{circles.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).map(c => <CircleCard key={c.name} circle={c} onOpen={() => go('Public Circle')} />)}</div>}</main></div>
}

const authScreens = ['Login', 'Register', 'Forgot', 'Verify email', 'Reset password', 'Onboarding'] as const
type AuthScreen = typeof authScreens[number]

function AccountFlow({ screen, go, complete, onboardingDone }: { screen: AuthScreen; go: Navigate; complete: (town?: string) => void; onboardingDone: boolean }) {
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const title = { Login: 'Welcome back', Register: 'Create your account', Forgot: 'Forgot your password?', 'Verify email': 'Verify your email', 'Reset password': 'Choose a new password', Onboarding: 'Make CoastCircles yours' }[screen]
  const password = ['Login', 'Register', 'Reset password'].includes(screen)
  const confirm = screen === 'Register' || screen === 'Reset password'
  const button = (label: string, action: () => void) => <button type="button" className="primary-button secondary min-h-11 !text-sm" onClick={action}>{label}</button>
  return <div className="auth-shell">
    <button className="auth-brand" onClick={() => go('Landing')}><Logo /></button>
    <div className="auth-photo"><img src={coastalCommunity} alt="" /><div><span>“</span><h2>A simple way to feel part of where you live.</h2><p>Activities and communities across the coast.</p></div></div>
    <main className="auth-card"><button className="back-link min-h-11" onClick={() => go('Landing')}>← Back to welcome</button>
      <form onSubmit={e => {
        e.preventDefault()
        const fields = new FormData(e.currentTarget)
        setError('')
        if (confirm && fields.get('password') !== fields.get('confirm')) { setError('Passwords do not match.'); return }
        if (screen === 'Login') {
          // Sign-in is not connected yet, so no password is checked here.
          setMessage('Pending integration: sign-in is not connected yet. You have not been signed in.')
        } else if (screen === 'Register') go('Verify email')
        else if (screen === 'Forgot') setMessage('Pending integration: no reset email is sent in this prototype.')
        else if (screen === 'Reset password') setMessage('Pending integration: no password was changed. Reset will be connected to the CoastCircles API.')
        else setMessage('Pending integration: onboarding preferences are not saved yet.')
      }}>
        <span className="section-kicker">Account preview</span><h1>{title}</h1>
        {screen === 'Verify email' ? <><p>Pending integration: no verification email is sent in this prototype, and registration is not connected yet.</p>{button('Continue to onboarding (prototype)', () => go('Onboarding'))}</> : null}
        {screen === 'Onboarding' && <><label>Preferred town<select name="town"><option>Both towns</option><option>Swakopmund</option><option>Walvis Bay</option></select></label><fieldset className="grid gap-2"><legend className="mb-2 text-sm">Interests (optional)</legend>{['Outdoors', 'Arts & crafts', 'Fitness', 'Food & coffee'].map(interest => <label key={interest} className="check-label min-h-11"><input type="checkbox" name="interest" value={interest} />{interest}</label>)}</fieldset></>}
        {!message && ['Login', 'Register', 'Forgot'].includes(screen) && <>{screen === 'Register' && <label>Full name<input required name="name" autoComplete="name" /></label>}<label>Email address<input required name="email" type="email" autoComplete="email" /></label></>}
        {!message && password && <><label>Password<input required name="password" minLength={screen === 'Login' ? undefined : 8} type={show ? 'text' : 'password'} autoComplete={screen === 'Login' ? 'current-password' : 'new-password'} /></label>{confirm && <label>Confirm password<input required name="confirm" minLength={8} type={show ? 'text' : 'password'} autoComplete="new-password" /></label>}<button type="button" className="form-link min-h-11" aria-pressed={show} onClick={() => setShow(!show)}>{show ? 'Hide passwords' : 'Show passwords'}</button></>}
        {!message && screen === 'Register' && <label className="check-label"><input required type="checkbox" />I accept the terms for this preview.</label>}
        {error && <p role="alert" className="!text-red-800">{error}</p>}
        {message ? <><p role="status">{message}</p>{button('Back to sign in', () => go('Login'))}</> : screen !== 'Verify email' && <button type="submit" className="primary-button min-h-11 !text-sm">{{ Login: 'Sign in', Register: 'Create account', Forgot: 'Request reset', 'Reset password': 'Reset password', Onboarding: 'Finish onboarding' }[screen]}</button>}
        {screen === 'Login' && !message && <><p>Pending integration: sign-in is not connected yet. Nothing is verified or saved in this prototype.</p>{button('Forgot password?', () => go('Forgot'))}{button('Create account', () => go('Register'))}</>}
        {screen !== 'Login' && screen !== 'Onboarding' && button('Return to login', () => go('Login'))}
      </form>
    </main>
  </div>
}

function AuthPage({ mode, go, enter }: { mode: 'Login' | 'Register' | 'Forgot'; go: Navigate; enter: (role: Role) => void }) {
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const title = mode === 'Login' ? 'Welcome back' : mode === 'Register' ? 'Create your account' : 'Reset your password'
  return <div className="auth-shell"><button className="auth-brand" onClick={() => go('Landing')}><Logo /></button><div className="auth-photo"><img src={coastalCommunity} alt="" /><div><span>“</span><h2>A simple way to feel part of where you live.</h2><p>Activities and communities across the coast.</p></div></div><main className="auth-card"><button className="back-link" onClick={() => go(mode === 'Forgot' ? 'Login' : 'Landing')}>← Back</button>{submitted ? <div className="success-state"><div>✓</div><span className="section-kicker">AUTH-06</span><h1>{mode === 'Register' ? 'Check your inbox' : 'You’re all set'}</h1><p>{mode === 'Register' ? 'We sent a verification link to your email address.' : 'Your sign-in was successful.'}</p><PrimaryButton onClick={() => mode === 'Register' ? setSubmitted(false) : enter('Member')}>{mode === 'Register' ? 'Return to registration' : 'Continue to CoastCircles'}</PrimaryButton></div> : <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }}><span className="section-kicker">{mode === 'Login' ? 'AUTH-01' : mode === 'Register' ? 'AUTH-02' : 'AUTH-04'}</span><h1>{title}</h1><p>{mode === 'Login' ? 'Sign in to keep exploring your community.' : mode === 'Register' ? 'Start finding people and activities near you.' : 'We’ll send secure reset instructions to your email.'}</p>{mode === 'Register' && <label>Full name<input required placeholder="Your full name" /></label>}<label>Email address<input required type="email" placeholder="alex@example.com" /></label>{mode !== 'Forgot' && <label>Password<div className="password-field"><input required minLength={8} type={showPassword ? 'text' : 'password'} placeholder="At least 8 characters" /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button></div></label>}{mode === 'Register' && <><label>Town<select required defaultValue=""><option value="" disabled>Select your town</option><option>Swakopmund</option><option>Walvis Bay</option></select></label><label className="check-label"><input required type="checkbox" />I agree to the Terms and Privacy Notice.</label></>}<PrimaryButton onClick={() => {}}>{mode === 'Login' ? 'Sign in' : mode === 'Register' ? 'Create account' : 'Send reset instructions'}</PrimaryButton>{mode === 'Login' && <button type="button" className="form-link" onClick={() => go('Forgot')}>Forgot password?</button>}<div className="auth-switch">{mode === 'Login' ? 'New to CoastCircles?' : 'Already have an account?'} <button type="button" onClick={() => go(mode === 'Login' ? 'Register' : 'Login')}>{mode === 'Login' ? 'Create account' : 'Sign in'}</button></div></form>}</main></div>
}

function DetailPage({ type, visitor, status, setStatus, go, back, notify }: { type: 'Circle' | 'Activity'; visitor?: boolean; status: string; setStatus: (s: string) => void; go: Navigate; back: () => void; notify: (s: string) => void }) {
  const activity = type === 'Activity'
  return <div className="detail-page"><BackHeader id={visitor ? (activity ? 'PUB-04' : 'PUB-03') : (activity ? 'MEM-12' : 'MEM-06')} title={activity ? 'Activity details' : 'Circle details'} back={back} /><div className="detail-hero"><img src={coastalCommunity} alt={activity ? 'Friends meeting for a beach walk' : 'Members of Coastal Walkers'} /><div className="detail-hero-copy"><span className="eyebrow">{activity ? 'Coastal Walkers · Outdoors' : 'Outdoors · Open membership'}</span><h2>{activity ? 'Sunrise Beach Walk' : 'Coastal Walkers'}</h2><p>{activity ? 'Start the weekend with an easy-paced walk along the beach, followed by coffee for anyone who wants to stay.' : 'Easy-going coastal walks for fresh air, conversation and genuine connection. Newcomers are always welcome.'}</p><div className="detail-meta">{activity ? <><span><Icon name="calendar" size={16} />Saturday, 14 September · 07:00</span><span><Icon name="pin" size={16} />Mole Beach, Swakopmund</span><span><Icon name="users" size={16} />8 of 20 places available</span></> : <><span><Icon name="pin" size={16} />Swakopmund</span><span><Icon name="users" size={16} />128 members</span><span><Icon name="shield" size={16} />Organised by Sarah K.</span></>}</div><div className="detail-actions">{visitor ? <><PrimaryButton onClick={() => go('Login')}>{activity ? 'Sign in to join' : 'Sign in to join circle'}</PrimaryButton><PrimaryButton kind="secondary" onClick={() => go('Register')}>Create account</PrimaryButton></> : <><PrimaryButton onClick={() => notify('Pending integration: joining is direct once connected. No place was booked.')}>{activity ? 'Join activity' : 'Request membership'}</PrimaryButton><PrimaryButton kind="secondary" onClick={() => go(activity ? 'Circle Details' : 'Explore')}>{activity ? 'View circle' : 'View activities'}</PrimaryButton></>}</div></div></div><div className="detail-columns"><section><h3>What to expect</h3><p>{activity ? 'A relaxed 4 km route on firm sand. Wear comfortable shoes and bring water. We keep the pace conversational and nobody gets left behind.' : 'We meet two or three times each month for walks suited to different comfort levels. Official updates are always marked clearly.'}</p><div className="safety-note"><Icon name="shield" /><div><b>Know before you go</b><p>Exact meeting details are shared with confirmed participants. You can report safety concerns at any time.</p></div></div></section><aside><h3>{activity ? 'Organiser' : 'Upcoming activities'}</h3><div className="organiser-row"><span className="avatar small">S</span><div><b>Sarah K.</b><small>Approved organiser</small></div></div>{activity ? <button className="settings-row" onClick={() => go('Circle Details')}><Icon name="users" />Coastal Walkers<Icon name="chevron" /></button> : <button className="mini-event" onClick={() => go('Activity Details')}><b>Sunrise Beach Walk</b><span>Sat, 14 Sep · 07:00</span><Icon name="chevron" /></button>}<button className="report-link" onClick={() => visitor ? go('Login') : go('Report')}>Report {type.toLowerCase()}</button></aside></div></div>
}

function ParticipationPage({ go, back, setStatus }: { go: Navigate; back: () => void; setStatus: (s: string) => void }) {
  return <div className="narrow-flow"><BackHeader id="MEM-13" title="Request to join" back={back} /><div className="context-card"><div className="mini-art sand"><b>14</b><span>SEP</span></div><div><span className="eyebrow">Coastal Walkers</span><h3>Sunrise Beach Walk</h3><p>Saturday · 07:00 · Mole Beach</p></div></div><section className="flow-card"><h2>Ready to request your place?</h2><p>This activity requires organiser approval. Sending a request does not confirm your place immediately.</p><div className="process-list"><div><span>1</span><p><b>Send your request</b>The organiser will be notified.</p></div><div><span>2</span><p><b>Wait for approval</b>You’ll receive an in-app notification.</p></div><div><span>3</span><p><b>Get the final details</b>Meeting information appears once confirmed.</p></div></div><PrimaryButton onClick={() => { setStatus('pending'); go('Participation Status') }}>Submit request</PrimaryButton><PrimaryButton kind="secondary" onClick={back}>Cancel</PrimaryButton></section></div>
}

function StatusPage({ go, back }: { go: Navigate; back: () => void }) {
  return <div className="narrow-flow"><BackHeader id="MEM-14" title="Participation status" back={back} /><section className="status-panel"><div className="big-status pending">Pending</div><h2>Your request is with the organiser</h2><p>You requested to join Sunrise Beach Walk on 8 September. We’ll notify you as soon as Sarah responds.</p><div className="status-timeline"><i className="done" /><div><b>Request sent</b><small>8 September · 14:32</small></div><i /><div><b>Organiser decision</b><small>Usually within 48 hours</small></div></div><PrimaryButton onClick={() => go('Activity Details')}>View activity</PrimaryButton><PrimaryButton kind="secondary" onClick={() => go('My Activities')}>Go to My Activities</PrimaryButton></section></div>
}

function MomentImage({ index, alt }: { index: number; alt: string }) {
  return <div className={`moment-crop crop-${index}`}><img src={communityMoments} alt={alt} /></div>
}

function MomentCard({ moment, index, onOpen, compact = false }: { moment: typeof momentData[0]; index: number; onOpen: () => void; compact?: boolean }) {
  return <article className={`moment-card ${compact ? 'compact' : ''}`}><button className="moment-photo-button" onClick={onOpen}><MomentImage index={index} alt={`${moment.activity} community review`} /></button><div className="moment-card-copy"><div className="review-label"><span>Activity review</span><span aria-label={`${moment.rating} out of 5 stars`}>{'★'.repeat(moment.rating)}</span></div><h3><button onClick={onOpen}>{moment.activity}</button></h3><button className="circle-link" onClick={onOpen}>{moment.circle}</button><p>“{moment.excerpt}”</p><div className="reviewer"><span className="avatar small">{moment.reviewer[0]}</span><span><b>{moment.reviewer}</b><small>Attended participant · Public</small></span></div><button className="text-button" onClick={onOpen}>View full review <Icon name="arrow" size={16} /></button></div></article>
}

const momentTowns = ['Walvis Bay', 'Swakopmund', 'Walvis Bay', 'Swakopmund']
const reviewDates = ['2025-08-24', '2025-08-22', '2025-08-15', '2025-08-10']
const picnicPhoto = new URL('./assets/lagoon-review.png', import.meta.url).href

const thumbnailSizes = [
  'h-[150px] sm:h-[165px] md:h-[160px] lg:h-[170px]',
  'h-[260px] sm:h-[285px] md:h-[260px] lg:h-[280px]',
  'h-[205px] sm:h-[225px] md:h-[210px] lg:h-[225px]',
  'h-[150px] sm:h-[165px] md:h-[160px] lg:h-[170px]',
]

function ReviewPhoto({ index, landscape = false, thumbnail = false }: { index: number; landscape?: boolean; thumbnail?: boolean }) {
  const [failed, setFailed] = useState(false)
  const alt = `Illustrative attendee photograph from ${momentData[index].activity}`
  return <div className={`relative w-full overflow-hidden rounded-xl bg-[var(--soft-blue)] ${thumbnail ? thumbnailSizes[index] : ''}`} style={thumbnail ? { containerType: 'size' } : { aspectRatio: landscape ? '3 / 2' : '4 / 9' }}>
    {failed ? <span role="img" aria-label={alt} className="absolute inset-0 grid place-items-center p-2 text-center text-sm">Photo unavailable</span> : landscape ? <img alt={alt} loading="lazy" onError={() => setFailed(true)} src={picnicPhoto} className="h-full w-full object-cover object-center" /> :
      <div className="absolute left-1/2 top-1/2 aspect-[4/9] -translate-x-1/2 -translate-y-1/2 overflow-hidden" style={{ width: thumbnail ? 'max(100%, 44.4445cqh)' : '100%' }}>
        <img alt={alt} loading="lazy" onError={() => setFailed(true)} src={communityMoments} className="absolute top-0 h-full max-w-none object-cover object-center" style={{ width: '400%', left: `${-100 * index}%` }} />
      </div>}
  </div>
}

function MomentsFeed({ go, back }: { go: Navigate; back: () => void }) {
  const [count, setCount] = useState(3)
  const [town, setTown] = useState('')
  const [selected, setSelected] = useState<number | null>(null)
  const [photo, setPhoto] = useState(0)
  const [loading, setLoading] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const results = momentData.filter(m => !town || momentTowns[m.position] === town)
  const hasMore = count < results.length
  useEffect(() => {
    if (!hasMore || !sentinel.current || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setLoading(true) })
    observer.observe(sentinel.current)
    return () => observer.disconnect()
  }, [hasMore])
  useEffect(() => {
    if (!loading) return
    const timer = window.setTimeout(() => { setCount(n => n + 3); setLoading(false) }, 350)
    return () => window.clearTimeout(timer)
  }, [loading])
  const review = selected === null ? null : momentData[selected]
  const wideColumns = Math.min(count, results.length) >= 5 ? 'min-[1440px]:columns-5' : ''
  return <div className="page md:mx-auto md:max-w-[1200px]">
    <BackHeader id="MEM-19" title="Community Moments" back={back} />
    <p className="page-intro">A glimpse of what our community is getting up to.</p>
    <div className="my-6 flex flex-wrap items-center gap-4 text-sm">
      <label className="flex items-center gap-2">Town<select className="min-h-11 rounded-lg border border-[var(--line)] bg-white px-3" value={town} onChange={e => { setTown(e.target.value); setCount(3) }}><option value="">All towns</option><option>Swakopmund</option><option>Walvis Bay</option></select></label>
      <span role="status">{results.length} moments</span>
    </div>
    {!results.length && <EmptyState title="No moments to show" text="Try another town to see more public reviews." action="Show all towns" onAction={() => setTown('')} />}
    <div className={`columns-2 gap-3 sm:gap-5 md:columns-3 lg:columns-4 xl:gap-6 ${wideColumns}`}>
      {results.slice(0, count).map(m => <article key={m.activity} className="mb-5 break-inside-avoid">
        <button className="block w-full rounded-xl text-left" aria-label={`Open review of ${m.activity}`} onClick={() => { setSelected(m.position); setPhoto(0); dialog.current?.showModal() }}><ReviewPhoto index={m.position} landscape={m.position === 0} thumbnail /></button>
        <div className="px-0.5 pt-2 text-sm leading-snug"><h2 className="font-semibold text-[var(--navy)]">{m.activity}</h2><p className="mt-1 text-[var(--muted)]">{momentTowns[m.position]} · {m.reviewer}</p><p className="mt-1 text-[var(--muted)]"><time dateTime={reviewDates[m.position]}>{new Date(`${reviewDates[m.position]}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</time> · <span aria-label={`${m.rating} out of 5 stars`}>★ {m.rating}</span></p></div>
      </article>)}
    </div>
    {hasMore && <div ref={sentinel} className="mt-3">{loading ? <div role="status" className="rounded-xl bg-[var(--soft-blue)] p-5 text-sm">Loading more moments…</div> : <PrimaryButton kind="secondary" onClick={() => setLoading(true)}>Load more moments</PrimaryButton>}</div>}
    <dialog ref={dialog} aria-labelledby="photo-review-title" className="m-auto max-h-[92dvh] w-[calc(100%-24px)] max-w-3xl overflow-y-auto rounded-2xl bg-white p-4 text-[var(--navy)] backdrop:bg-black/55 sm:p-7">
      {review && <><div className="mb-4 flex items-start justify-between gap-3"><div><p className="text-sm text-[var(--muted)]">Public activity review</p><h2 id="photo-review-title" className="text-xl font-semibold">{review.activity}</h2></div><button className="icon-button !h-11 !w-11 shrink-0" aria-label="Close review and return to feed" onClick={() => dialog.current?.close()}><Icon name="close" /></button></div>
      <div className="mx-auto" style={{ maxWidth: review.position === 0 && photo === 0 ? 640 : 270 }}><ReviewPhoto key={`${review.position}-${photo}`} index={review.position} landscape={review.position === 0 && photo === 0} /></div>
      {review.position === 0 && <div className="mt-3 flex items-center justify-center gap-3 text-sm"><PrimaryButton kind="secondary" disabled={photo === 0} onClick={() => setPhoto(0)}>Previous</PrimaryButton><span aria-live="polite">{photo + 1} / 2</span><PrimaryButton kind="secondary" disabled={photo === 1} onClick={() => setPhoto(1)}>Next</PrimaryButton></div>}
      <div className="mt-5 space-y-2 text-sm"><p>{review.circle} · {momentTowns[review.position]}</p><p>{review.reviewer} · {reviewDates[review.position]} · ★ {review.rating}/5</p><p>{review.excerpt}</p><button className="report-link min-h-11 !text-sm" onClick={() => { dialog.current?.close(); go('Report') }}>Report this review</button></div></>}
    </dialog>
    <div className="privacy-explainer"><Icon name="shield" /><p className="!text-sm"><b>From public activity reviews.</b> These illustrative photos show how reviews from recorded attendees appear here. Circle-only reviews aren’t shown in this feed.</p></div>
  </div>
}

function MomentDetail({ index, go, back }: { index: number; go: Navigate; back: () => void }) {
  const moment = momentData[index]
  return <div className="page"><BackHeader id="MEM-20" title="Community Moment" back={back} /><div className="moment-detail"><MomentImage index={index} alt={`Illustrative review photograph from ${moment.activity}`} /><article><div className="review-label"><span>Public activity review</span><span aria-label={`${moment.rating} out of 5 stars`}>{'★'.repeat(moment.rating)}</span></div><h2>{moment.activity}</h2><p className="!text-sm">{moment.circle} · {momentTowns[index]}</p><p className="!text-sm">“{moment.excerpt}”</p><p className="!text-sm">{moment.reviewer} · Attended participant</p><button className="report-link min-h-11 !text-sm" onClick={() => go('Report')}>Report this review</button></article></div></div>
}

function AttendancePage({ go, back }: { go: Navigate; back: () => void }) {
  return <div className="page"><BackHeader id="MEM-16" title="Attendance history" back={back} /><p className="page-intro">Reviews are available only after an authorised organiser records your attendance.</p><div className="eligibility-list"><article><span className="eligibility-icon yes">✓</span><div><span className="status confirmed">Attendance recorded</span><h3>Dunes Through a Lens</h3><p>22 August · Coastal Shutter Club</p></div><PrimaryButton onClick={() => go('Submit Review')}>Leave review</PrimaryButton></article><article><span className="eligibility-icon wait">···</span><div><span className="status pending">Awaiting attendance record</span><h3>Harbour Food Walk</h3><p>17 August · Walvis Bay Food Club</p></div><PrimaryButton disabled onClick={() => {}}>Review unavailable</PrimaryButton></article><article><span className="eligibility-icon yes">✓</span><div><span className="status confirmed">Review submitted</span><h3>Lagoon Picnic Morning</h3><p>9 August · Walvis Bay Weekenders</p></div><PrimaryButton kind="secondary" onClick={() => go('Moment Details')}>View review</PrimaryButton></article></div></div>
}

function ReviewPage({ go, back }: { go: Navigate; back: () => void }) {
  const [rating, setRating] = useState(0)
  const [visibility, setVisibility] = useState('Public')
  const [photo, setPhoto] = useState(false)
  return <div className="narrow-flow review-flow"><BackHeader id="MEM-17" title="Leave a review" back={back} /><div className="context-card"><MomentImage index={1} alt="Dunes photography activity" /><div><span className="eyebrow">Attendance recorded</span><h3>Dunes Through a Lens</h3><p>22 August · Swakopmund</p></div></div><form onSubmit={e => { e.preventDefault(); go('Review Submitted') }} className="flow-card"><fieldset><legend>How was your experience?</legend><div className="rating-selector">{[1,2,3,4,5].map(n => <button type="button" className={n <= rating ? 'selected' : ''} key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}>★</button>)}</div></fieldset><label>Share your experience<textarea required placeholder="What made this activity memorable?" rows={5} /></label><fieldset><legend>Photographs <small>Optional</small></legend>{photo ? <div className="upload-preview"><MomentImage index={1} alt="Selected review upload" /><button type="button" onClick={() => setPhoto(false)}>Remove photograph</button></div> : <button type="button" className="upload-box" onClick={() => setPhoto(true)}><Icon name="spark" /><b>Add a photograph</b><span>Simulate image selection</span></button>}<p className="consent-copy">Only share photographs you have permission to share, especially where people are identifiable.</p></fieldset><fieldset><legend>Who can see this review?</legend><label className={`choice-card ${visibility === 'Public' ? 'selected' : ''}`}><input type="radio" name="visibility" checked={visibility === 'Public'} onChange={() => setVisibility('Public')} /><span><b>Public</b><small>Review photographs may appear in Community Moments.</small></span></label><label className={`choice-card ${visibility !== 'Public' ? 'selected' : ''}`}><input type="radio" name="visibility" checked={visibility !== 'Public'} onChange={() => setVisibility('Circle members only')} /><span><b>Circle members only</b><small>Visible only inside the associated Circle.</small></span></label></fieldset><PrimaryButton disabled={!rating} onClick={() => {}}>Submit review</PrimaryButton><PrimaryButton kind="secondary" onClick={back}>Cancel</PrimaryButton></form></div>
}

function ReviewSubmitted({ go }: { go: Navigate }) {
  return <div className="narrow-flow"><section className="success-state standalone"><div>!</div><span className="section-kicker">MEM-18</span><h1>Review not submitted</h1><p>Pending integration: reviews are not connected to the CoastCircles API yet. Nothing was submitted.</p><MomentImage index={1} alt="Submitted review photograph" /><div className="success-actions"><PrimaryButton onClick={() => go('Community Moments')}>View Community Moments</PrimaryButton><PrimaryButton kind="secondary" onClick={() => go('Activity Details')}>View activity</PrimaryButton><button onClick={() => go('Home')}>Return home</button></div></section></div>
}

function ReportPage({ go, back }: { go: Navigate; back: () => void }) {
  return <div className="narrow-flow"><BackHeader id="MEM-29" title="Report content" back={back} /><form className="flow-card" onSubmit={e => { e.preventDefault(); go('Report Submitted') }}><div className="emergency-note"><b>CoastCircles is not an emergency service.</b><p>If someone is in immediate danger, contact local emergency services.</p></div><label>What are you reporting?<select required defaultValue=""><option value="" disabled>Select a category</option><option>Dangerous activity</option><option>Harassment or threats</option><option>Fraud or scams</option><option>Unsafe arrangements</option><option>Inappropriate content</option><option>Other violation</option></select></label><label>Tell us what happened<textarea required rows={5} placeholder="Include the details our moderation team should know." /></label><button type="button" className="upload-box"><Icon name="shield" /><b>Add optional evidence</b><span>Images or documents</span></button><PrimaryButton onClick={() => {}}>Submit report</PrimaryButton><PrimaryButton kind="secondary" onClick={back}>Cancel</PrimaryButton></form></div>
}

function EmptyState({ title, text, action, onAction }: { title: string; text: string; action: string; onAction: () => void }) {
  return <div className="empty-state"><Icon name="compass" size={30} /><h2>{title}</h2><p>{text}</p><PrimaryButton onClick={onAction}>{action}</PrimaryButton></div>
}

const workspaceContent: Record<Role, { id: string; title: string; intro: string; stats: [string,string][]; actions: [string,string,string][] }> = {
  Member: { id: 'MEM-01', title: 'Member home', intro: '', stats: [], actions: [] },
  Organiser: { id: 'ORG-01', title: 'Organiser workspace', intro: 'Manage the communities and activities you are authorised to organise. You can hold active appointments in up to three Circles.', stats: [['2','Managed circles'],['4','Upcoming activities'],['7','Requests to review'],['86%','Repeat participation']], actions: [['Managed circles','2 active appointments','Managed Circles'],['Managed activities','Circle and standalone activities','Managed Activities'],['Create activity','Publish a new gathering','Create Activity'],['Record attendance','Enable participant reviews','Record Attendance'],['Announcements','Keep participants informed','Create Announcement'],['Activity analytics','Participation and review trends','Analytics']] },
  Moderator: { id: 'MOD-01', title: 'Moderation workspace', intro: 'Review reports consistently and keep community participation safe.', stats: [['2','Critical cases'],['5','High priority'],['11','Assigned to you'],['28','Open cases']], actions: [['Shared moderation queue','All unassigned and active cases','Moderation Queue'],['Assigned cases','Cases currently owned by you','Moderation Queue'],['Critical cases','Immediate attention required','Case Details'],['Escalated cases','Awaiting administrator input','Case Details']] },
  Administrator: { id: 'ADM-01', title: 'Administration workspace', intro: 'Platform operations, approvals and oversight in one place.', stats: [['8','Organiser applications'],['3','Circle approvals'],['2','Critical cases'],['1,284','Active members']], actions: [['Organiser applications','Review submitted applications','Application Review'],['Circle approvals','Pending circles remain private','Circle Approvals'],['Organiser appointments','Maximum three active appointments','Appointments'],['Restrictions','Active and expired controls','Restrictions'],['Moderation oversight','All cases and assignments','Moderation Queue'],['Platform analytics','Participation across both towns','Analytics']] },
}

function Workspace({ role, go }: { role: Role; go: Navigate }) {
  const data = workspaceContent[role]
  return <div className="page workspace"><span className="section-kicker">{data.id}</span><h1>{data.title}</h1><p className="page-intro">{data.intro}</p><div className="stat-grid">{data.stats.map(([value,label]) => <article key={label}><strong>{value}</strong><span>{label}</span></article>)}</div><div className="workspace-grid">{data.actions.map(([title,desc,dest]) => <button key={title} onClick={() => go(dest)}><span className="workspace-icon"><Icon name={title.toLowerCase().includes('analytics') ? 'spark' : title.toLowerCase().includes('case') || title.toLowerCase().includes('restriction') ? 'shield' : 'calendar'} /></span><span><b>{title}</b><small>{desc}</small></span><Icon name="chevron" /></button>)}</div><section className="ops-table"><div className="section-heading"><div><span className="section-kicker">Needs attention</span><h2>Recent work</h2></div><button onClick={() => go(role === 'Organiser' ? 'Managed Activities' : 'Moderation Queue')}>View all <Icon name="arrow" size={16} /></button></div>{(role === 'Organiser' ? [['Sunrise Beach Walk','3 participation requests','Pending'],['Creative Coast Workshop','Attendance not recorded','Action needed'],['Lagoon Birding Morning','14 confirmed participants','Active']] : role === 'Moderator' ? [['CASE-1048','Dangerous activity report','Critical'],['CASE-1041','Harassment or threats','High'],['CASE-1039','Inappropriate content','Normal']] : [['CC-0042','Circle approval · Dune Runners','Pending'],['OA-0184','Organiser application · T. Amutenya','Review'],['CASE-1048','Critical moderation case','Escalated']]).map(row => <button key={row[0]} onClick={() => go(role === 'Organiser' ? 'Activity Management' : role === 'Moderator' ? 'Case Details' : 'Approval Review')}><b>{row[0]}</b><span>{row[1]}</span><i>{row[2]}</i><Icon name="chevron" /></button>)}</section></div>
}

function ManagementPage({ page, go, back, notify }: { page: string; go: Navigate; back: () => void; notify: (s: string) => void }) {
  const isCase = ['Moderation Queue','Case Details','Moderation Action'].includes(page)
  const isApproval = ['Organiser Applications','Circle Approvals','Approval Review','Application Review','Appointments','Restrictions'].includes(page)
  const idMap: Record<string,string> = { 'Managed Circles':'ORG-02','Managed Activities':'ORG-09','Create Activity':'ORG-11','Activity Management':'ORG-10','Record Attendance':'ORG-16','Create Announcement':'ORG-17','Analytics':'ORG-18','Moderation Queue':'MOD-02','Case Details':'MOD-03','Moderation Action':'MOD-06','Circle Approvals':'ADM-04','Approval Review':'ADM-05','Application Review':'ADM-03','Appointments':'ADM-06','Restrictions':'ADM-08' }
  if (page === 'Create Activity') return <FormWorkflow title="Create activity" id="ORG-11" back={back} onSubmit={() => notify('Pending integration: the activity was not created.')} />
  if (page === 'Record Attendance') return <AttendanceRecord back={back} notify={notify} />
  if (page === 'Moderation Action') return <ActionForm back={back} go={go} />
  if (page === 'Analytics') return <AnalyticsPage back={back} />
  return <div className="page"><BackHeader id={idMap[page] || 'ORG-10'} title={page} back={back} />{page === 'Case Details' ? <CaseDetail go={go} /> : page === 'Approval Review' || page === 'Application Review' ? <ApprovalDetail page={page} notify={notify} go={go} /> : <><div className="management-toolbar"><label><Icon name="search" /><input placeholder={`Search ${page.toLowerCase()}`} /></label><button onClick={() => notify('Filters opened')}>Filter</button><button onClick={() => notify('Sort options opened')}>Sort</button></div><div className="management-list">{[1,2,3,4].map((n) => <article key={n}><span className={`priority-dot ${n === 1 && isCase ? 'critical' : ''}`} /><div><span className="eyebrow">{isCase ? `CASE-10${48-n}` : isApproval ? 'Awaiting review' : 'Swakopmund'}</span><h3>{isCase ? ['Dangerous activity arrangements','Harassment report','Suspected scam','Inappropriate image'][n-1] : isApproval ? ['Dune Runners','Ocean Makers','Kite Community','Weekend Readers'][n-1] : activities[(n-1)%3].title}</h3><p>{isCase ? 'Reported today · Unassigned' : isApproval ? 'Submitted by an approved organiser' : 'Upcoming · Participants and attendance'}</p></div><span className={`status ${n === 1 ? 'pending' : 'confirmed'}`}>{n === 1 ? 'Needs attention' : 'Active'}</span><button onClick={() => go(isCase ? 'Case Details' : isApproval ? 'Approval Review' : 'Activity Management')}><Icon name="chevron" /></button></article>)}</div></>}</div>
}

function FormWorkflow({ title, id, back, onSubmit }: { title: string; id: string; back: () => void; onSubmit: () => void }) {
  return <div className="narrow-flow"><BackHeader id={id} title={title} back={back} /><form className="flow-card" onSubmit={e => { e.preventDefault(); onSubmit() }}><label>Activity title<input required placeholder="Give the activity a clear name" /></label><label>Description<textarea required rows={4} placeholder="What should participants expect?" /></label><div className="form-grid"><label>Category<select required><option>Outdoors</option><option>Arts & crafts</option><option>Wellness</option></select></label><label>Town<select required><option>Swakopmund</option><option>Walvis Bay</option></select></label><label>Date<input type="date" required /></label><label>Capacity<input type="number" min="1" defaultValue="20" required /></label></div><label>Associated Circle <small>Optional</small><select><option>Standalone activity</option><option>Coastal Walkers · Active appointment</option><option>Creative Coast · Active appointment</option></select></label><div className="safety-note"><Icon name="shield" /><div><b>Permission check</b><p>Only Circles with an active organiser appointment are available.</p></div></div><button type="button" className="upload-box"><Icon name="spark" /><b>Add up to three images</b><span>PNG or JPEG</span></button><PrimaryButton onClick={() => {}}>Create activity</PrimaryButton><PrimaryButton kind="secondary" onClick={back}>Cancel</PrimaryButton></form></div>
}

function AttendanceRecord({ back, notify }: { back: () => void; notify: (s: string) => void }) {
  const [checked, setChecked] = useState([true,true,false,false])
  return <div className="page"><BackHeader id="ORG-16" title="Record attendance" back={back} /><div className="attendance-summary"><span><b>Sunrise Beach Walk</b>Completed · 14 September</span><strong>{checked.filter(Boolean).length} of 4 marked attended</strong></div><div className="attendance-list">{['Alex Jacobs','Leah M.','Johannes K.','Nadia S.'].map((name,i) => <label key={name}><span className="avatar small">{name[0]}</span><span><b>{name}</b><small>Confirmed participant</small></span><input type="checkbox" checked={checked[i]} onChange={() => setChecked(checked.map((v,j) => j === i ? !v : v))} /></label>)}</div><div className="flow-actions"><PrimaryButton onClick={() => notify('Pending integration: attendance was not saved. Recording attendance will be connected to the CoastCircles API.')}>Save attendance</PrimaryButton><PrimaryButton kind="secondary" onClick={back}>Cancel</PrimaryButton></div></div>
}

function CaseDetail({ go }: { go: Navigate }) {
  return <div className="case-layout"><section><div className="case-title"><span className="status pending">Critical priority</span><h2>Unsafe arrangements at a public activity</h2><p>CASE-1048 · Reported today at 09:14</p></div><h3>Report description</h3><p>The meeting location changed to an isolated area shortly before the event. Several participants received conflicting instructions.</p><h3>Related content</h3><button className="related-content" onClick={() => go('Activity Details')}><Icon name="calendar" /><span><b>Dune Trail Meetup</b><small>Activity · Swakopmund</small></span><Icon name="chevron" /></button><h3>Evidence</h3><button className="text-button" onClick={() => go('Case Details')}>View 2 authorised files <Icon name="arrow" size={16} /></button></section><aside><h3>Case responsibility</h3><p>Currently unassigned in the shared queue.</p><PrimaryButton onClick={() => go('Moderation Action')}>Claim & take action</PrimaryButton><PrimaryButton kind="secondary" onClick={() => go('Moderation Action')}>Escalate to administrator</PrimaryButton></aside></div>
}

function ActionForm({ back, go }: { back: () => void; go: Navigate }) {
  return <div className="narrow-flow"><BackHeader id="MOD-06" title="Take moderation action" back={back} /><form className="flow-card" onSubmit={e => { e.preventDefault(); go('Case Resolved') }}><label>Outcome<select required><option value="">Select an action</option><option>No action</option><option>Issue warning</option><option>Hide or remove content</option><option>Restrict or cancel activity</option><option>Restrict organiser</option><option>Escalate</option></select></label><label>Reason<textarea required rows={5} placeholder="Provide an auditable reason for this action." /></label><div className="emergency-note"><b>This action is audited.</b><p>Only select outcomes allowed by your current moderation permissions.</p></div><PrimaryButton kind="danger" onClick={() => {}}>Confirm moderation action</PrimaryButton><PrimaryButton kind="secondary" onClick={back}>Cancel</PrimaryButton></form></div>
}

function ApprovalDetail({ page, notify, go }: { page: string; notify: (s: string) => void; go: Navigate }) {
  return <div className="approval-layout"><section><span className="status pending">Pending review</span><h2>{page === 'Application Review' ? 'Tulela Amutenya' : 'Dune Runners'}</h2><p>{page === 'Application Review' ? 'Organiser application · Submitted 4 September' : 'Circle approval · Submitted 6 September'}</p><dl><div><dt>Town</dt><dd>Swakopmund</dd></div><div><dt>Category</dt><dd>Outdoor fitness</dd></div><div><dt>Verification</dt><dd>Identity checks complete</dd></div><div><dt>History</dt><dd>No previous restrictions</dd></div></dl><h3>Submission statement</h3><p>I want to create welcoming beginner running groups with clear routes, responsible pacing and safe meeting points.</p></section><aside><h3>Decision</h3><p>Approving this Circle makes it publicly discoverable and activates the eligible creator appointment.</p><PrimaryButton onClick={() => { notify('Pending integration: the approval is not recorded. The approval workflow and audit record will be connected to the CoastCircles API.') }}>Approve</PrimaryButton><PrimaryButton kind="secondary" onClick={() => notify('Pending integration: information requests are not sent yet.')}>Request more information</PrimaryButton><PrimaryButton kind="danger" onClick={() => notify('Pending integration: rejection is not recorded.')}>Reject</PrimaryButton></aside></div>
}

function AnalyticsPage({ back }: { back: () => void }) {
  return <div className="page"><BackHeader id="ADM-15 / ORG-18" title="Participation analytics" back={back} /><div className="stat-grid analytics"><article><strong>1,284</strong><span>Active members</span><small>+8.2% this month</small></article><article><strong>68%</strong><span>Attendance rate</span><small>Across 94 activities</small></article><article><strong>41%</strong><span>Repeat participation</span><small>30-day return rate</small></article><article><strong>312</strong><span>Verified reviews</span><small>82% public visibility</small></article></div><div className="chart-card"><div className="section-heading"><div><span className="section-kicker">Last six months</span><h2>Participation by town</h2></div><button disabled title="Pending integration">Export summary</button></div><div className="bar-chart">{[42,55,48,68,72,86].map((v,i) => <div key={i}><i style={{height: `${v}%`}} /><span>{['Apr','May','Jun','Jul','Aug','Sep'][i]}</span></div>)}</div><div className="chart-legend"><span><i />Swakopmund</span><span><i />Walvis Bay</span></div></div><div className="privacy-explainer"><Icon name="shield" /><p><b>Privacy-aware metrics.</b> Analytics show aggregated participation patterns and never expose individual browsing histories.</p></div></div>
}

function MyActivitiesPage({ go }: { go: Navigate }) {
  const [tab, setTab] = useState<'Upcoming' | 'Pending' | 'Past'>('Upcoming')
  const copy = tab === 'Upcoming' ? ['Confirmed','Sunset Kayak at Walvis Bay Lagoon'] : tab === 'Pending' ? ['Request pending','Beginner Pottery Evening'] : ['Attendance recorded','Dunes Through a Lens']
  return <div className="page"><span className="section-kicker">MEM-15</span><h1>My Activities</h1><p className="page-intro">Participation status, upcoming plans and attendance history.</p><div className="segment compact">{(['Upcoming','Pending','Past'] as const).map(item => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item} <span>{item === 'Past' ? 4 : item === 'Pending' ? 1 : 2}</span></button>)}</div><div className="activity-list"><div className="list-activity"><div className="mini-art sand"><b>{tab === 'Past' ? '22' : '14'}</b><span>{tab === 'Past' ? 'AUG' : 'SEP'}</span></div><div><span className={`status ${tab === 'Pending' ? 'pending' : 'confirmed'}`}>{copy[0]}</span><h3>{copy[1]}</h3><p>{tab === 'Past' ? 'Completed · Attendance verified' : 'Saturday · 07:00'}</p><p>Swakopmund</p></div><button onClick={() => go(tab === 'Pending' ? 'Participation Status' : 'Activity Details')}><Icon name="chevron" /></button></div></div>{tab === 'Past' && <div className="history-prompt"><Icon name="spark" /><div><b>Your activity history</b><p>See which completed activities are eligible for a verified review.</p></div><PrimaryButton onClick={() => go('Attendance History')}>View attendance history</PrimaryButton></div>}</div>
}

function ProfilePage({ role, go, enter, notify }: { role: Role; go: Navigate; enter: (r: Role) => void; notify: (s: string) => void }) {
  return <div className="page profile-page"><div className="profile-hero"><div className="avatar">A</div><div><span className="section-kicker">MEM-23 · Your profile</span><h1>Alex Jacobs</h1><p><Icon name="pin" size={15} /> Swakopmund · {role}</p></div><button onClick={() => go('Edit Profile')}>Edit profile</button></div><div className="profile-grid"><section><h2>Interests</h2><div className="interest-list"><span>Outdoor walks</span><span>Creative arts</span><span>Wellness</span><span>Food & culture</span></div></section><section><h2>Settings</h2><button className="settings-row" onClick={() => go('Settings')}><Icon name="bell" />Notifications & preferences<Icon name="chevron" /></button><button className="settings-row" onClick={() => go('Settings')}><Icon name="shield" />Privacy & blocked users<Icon name="chevron" /></button><button className="settings-row" onClick={() => go('Settings')}><Icon name="settings" />Account & security<Icon name="chevron" /></button></section><section className="organiser-card"><Icon name="spark" /><div><h2>{role === 'Organiser' ? 'Your organiser workspace' : 'Bring people together'}</h2><p>{role === 'Organiser' ? 'Manage your authorised Circles, activities and attendance.' : 'Apply through the global organiser application to host local activities.'}</p><button onClick={() => role === 'Organiser' ? go('Organiser') : go('Organiser Application')}>{role === 'Organiser' ? 'Open workspace' : 'Start application'}</button></div></section><section className="prototype-access"><h2>Prototype role starting points</h2><p>Switch between permission-aware experiences for review.</p><div>{(['Member','Organiser','Moderator','Administrator'] as Role[]).map(item => <button className={item === role ? 'active' : ''} onClick={() => enter(item)} key={item}>{item}</button>)}</div><button className="logout-button" onClick={() => notify('Pending integration: logout is not connected yet. You remain signed in to this prototype.')}>Log out</button></section></div></div>
}

function MemberFormPage({ page, go, back, notify }: { page: string; go: Navigate; back: () => void; notify: (s: string) => void }) {
  if (page === 'Settings') return <div className="page"><BackHeader id="MEM-25" title="Settings" back={back} /><div className="settings-groups"><section><h2>Preferences</h2><button onClick={() => notify('Pending integration: preference not saved.')}><Icon name="bell" /><span><b>Notification preferences</b><small>In-app notifications always remain available</small></span><span className="toggle active" /></button><button onClick={() => notify('Pending integration: privacy settings are not connected yet.')}><Icon name="shield" /><span><b>Privacy</b><small>Approved visibility controls</small></span><Icon name="chevron" /></button></section><section><h2>Safety & account</h2><button onClick={() => notify('Pending integration: blocked users are not connected yet.')}><Icon name="users" /><span><b>Blocked users</b><small>2 blocked accounts</small></span><Icon name="chevron" /></button><button onClick={() => notify('Pending integration: account security is not connected yet.')}><Icon name="settings" /><span><b>Account security</b><small>Password and active sessions</small></span><Icon name="chevron" /></button><button className="danger-row" onClick={() => notify('Pending integration: account deletion is not connected yet.')}><Icon name="close" /><span><b>Delete account</b><small>Review consequences before continuing</small></span><Icon name="chevron" /></button></section></div></div>
  if (page === 'Organiser Application') return <div className="narrow-flow"><BackHeader id="MEM-31" title="Organiser application" back={back} /><form className="flow-card" onSubmit={e => { e.preventDefault(); notify('Pending integration: the organiser application was not submitted.'); go('Profile') }}><label>Town or towns of operation<select required><option>Swakopmund</option><option>Walvis Bay</option><option>Both towns</option></select></label><label>Intended activity types<input required placeholder="e.g. walking groups, beginner photography" /></label><label>How will you use CoastCircles?<textarea required rows={5} placeholder="Tell us about the welcoming activities you hope to organise." /></label><label>Relevant experience <small>Optional</small><textarea rows={3} placeholder="Community, event or safety experience" /></label><label className="check-label"><input type="checkbox" required />I agree to follow the CoastCircles Code of Conduct.</label><PrimaryButton onClick={() => {}}>Submit application</PrimaryButton><PrimaryButton kind="secondary" onClick={() => notify('Pending integration: drafts are not saved yet.')}>Save draft</PrimaryButton><PrimaryButton kind="secondary" onClick={back}>Cancel</PrimaryButton></form></div>
  return <div className="narrow-flow"><BackHeader id="MEM-24" title="Edit profile" back={back} /><form className="flow-card" onSubmit={e => { e.preventDefault(); notify('Pending integration: profile changes are not saved yet.'); go('Profile') }}><div className="edit-avatar"><span className="avatar">A</span><button type="button" onClick={() => notify('Pending integration: photo upload is not connected yet.')}>Change photograph</button></div><label>Display name<input required defaultValue="Alex Jacobs" /></label><label>Town<select defaultValue="Swakopmund"><option>Swakopmund</option><option>Walvis Bay</option></select></label><label>Interests<input defaultValue="Outdoor walks, Creative arts, Wellness" /></label><PrimaryButton onClick={() => {}}>Save changes</PrimaryButton><PrimaryButton kind="secondary" onClick={back}>Cancel</PrimaryButton></form></div>
}

function MyCoast({ go, role, saved, requested, openActivity, openReview }: { go: Navigate; role: Role; saved: string[]; requested: string[]; openActivity: Navigate; openReview: () => void }) {
  const sections: { title: string; icon: IconName; items: string[]; empty: string; action: string; open: Navigate; fallback: () => void }[] = [
    { title: 'Upcoming activities', icon: 'calendar', items: ['Sunset Kayak at Walvis Bay Lagoon'], empty: '', action: 'Confirmed · View plans', open: () => go('My Activities'), fallback: () => go('Explore') },
    { title: 'My Circles', icon: 'users', items: ['Coastal Walkers'], empty: '', action: 'View Circle', open: () => go('Circle Details'), fallback: () => go('Explore') },
    { title: 'Participation requests', icon: 'clock', items: requested, empty: 'No pending activity requests.', action: 'Pending · View request', open: openActivity, fallback: () => go('Explore') },
    { title: 'Saved activities', icon: 'compass', items: saved, empty: 'Save an activity to come back to it later.', action: 'Reopen activity', open: openActivity, fallback: () => go('Explore') },
    { title: 'My reviews', icon: 'spark', items: ['Lagoon Picnic Morning'], empty: '', action: 'View review', open: openReview, fallback: () => go('Attendance History') },
  ]
  return <div className="page">
    <span className="section-kicker">Your participation</span><h1>My Participation</h1><p className="page-intro">Keep track of what you’ve joined, what you’ve saved and what’s coming up.</p>
    <div className="mt-8 grid gap-4 lg:grid-cols-2">{sections.map(section => <section key={section.title} className="rounded-2xl border border-[var(--line)] bg-white p-5">
      <h2 className="mb-3 flex items-center gap-3 text-lg font-semibold text-[var(--navy)]"><Icon name={section.icon} />{section.title}</h2>
      {section.items.length ? section.items.map(item => <button key={item} className="flex min-h-14 w-full items-center justify-between gap-3 border-t border-[var(--line)] py-2 text-left text-sm" onClick={() => section.open(item)}><span><b className="block">{item}</b><span className="text-[var(--muted)]">{section.action}</span></span><Icon name="chevron" /></button>) : <><p className="mb-2 text-sm text-[var(--muted)]">{section.empty}</p><PrimaryButton kind="secondary" onClick={section.fallback}>Explore activities</PrimaryButton></>}
    </section>)}
    {role === 'Organiser' && <section className="rounded-2xl bg-[var(--soft-blue)] p-5"><h2 className="mb-3 text-lg font-semibold">Organiser workspace</h2><PrimaryButton onClick={() => go('Organiser')}>Open workspace</PrimaryButton></section>}</div>
  </div>
}

export default function App() {
  const [momentIndex, setMomentIndex] = useState(1)
  const [page, setPage] = useState('Landing')
  const [history, setHistory] = useState<string[]>([])
  const [role, setRole] = useState<Role>('Member')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [participationStatus, setParticipationStatus] = useState('available')
  const [activityName, setActivityName] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const [requested, setRequested] = useState<string[]>([])
  const [onboardingDone, setOnboardingDone] = useState(false)
  const [town, setTown] = useState('Both towns')

  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2400)
  }

  const go = (destination: string) => {
    setHistory(items => [...items, page])
    setPage(destination)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const back = () => {
    const previous = history[history.length - 1] || (page.startsWith('Public') ? 'Landing' : 'Home')
    setHistory(items => items.slice(0, -1))
    setPage(previous)
  }

  const enter = (nextRole: Role) => {
    setRole(nextRole)
    setHistory([])
    setPage(nextRole === 'Member' ? 'Home' : nextRole)
  }
  const openActivity: Navigate = title => { setActivityName(title); go('Discovered Activity') }
  const openMoment = (index: number) => { setMomentIndex(index); go('Moment Details') }

  if (page === 'Landing') return <PublicLanding go={go} enter={enter} />
  if (page === 'Public Explore') return <PublicExplore go={go} back={back} />
  if (authScreens.includes(page as AuthScreen)) return <AccountFlow key={page} screen={page as AuthScreen} go={go} onboardingDone={onboardingDone} complete={preference => { if (preference) setTown(preference); setOnboardingDone(true); enter('Member') }} />
  if (page === 'Public Activity' || page === 'Public Circle') return <div className="standalone-page"><header className="public-header"><button className="logo-button" onClick={() => go('Landing')}><Logo /></button><button className="public-signin" onClick={() => go('Login')}>Sign in</button><button className="public-create" onClick={() => go('Register')}>Create account</button></header><main className="wide-page"><DetailPage type={page === 'Public Activity' ? 'Activity' : 'Circle'} visitor status="available" setStatus={setParticipationStatus} go={go} back={back} notify={notify} /></main></div>

  const managementPages = ['Organiser Applications','Members','Activities','Audit History','Platform Settings','Managed Circles','Managed Activities','Create Activity','Activity Management','Record Attendance','Create Announcement','Analytics','Moderation Queue','Case Details','Moderation Action','Circle Approvals','Approval Review','Application Review','Appointments','Restrictions']
  const renderPage = () => {
    if (page === 'Home') return <Home setPage={go} openActivity={openActivity} openMoment={openMoment} town={town} setTown={setTown} />
    if (page === 'Explore' || page === 'Activities') return <Explore open={go} openActivity={openActivity} />
    if (page === 'My Coast' || page === 'My Participation') return <MyCoast go={go} role={role} saved={saved} requested={requested} openActivity={openActivity} openReview={() => openMoment(0)} />
    if (page === 'Discovered Activity') {
      const activity = activities.find(a => a.title === activityName) ?? activities[0]
      const isSaved = saved.includes(activity.title)
      const isPending = requested.includes(activity.title)
      const [description, expectations] = activityDescriptions[activity.title]
      return <div className="detail-page"><BackHeader id="MEM-12" title={activity.title} back={back} />
        <div className="detail-hero">
          {activity.tone === 'sand' ? <img src={coastalCommunity} alt="Friends walking together on the beach" onError={e => { e.currentTarget.hidden = true }} /> : <div aria-hidden="true" className={`activity-art ${activity.tone} !h-full min-h-40`} />}
          <section className="detail-hero-copy">
        <span className="eyebrow">{activity.circle}</span>
        <h2>About this activity</h2><p className="!text-sm">{description}</p>
        <div className="detail-meta"><span className="!text-sm"><Icon name="calendar" size={16} />{activity.date} · {activity.time}</span><span className="!text-sm"><Icon name="pin" size={16} />{activity.place}, {activity.town}</span></div>
        <p className="mb-4 !text-sm" role="status">{'Joining is direct: you join without approval once connected. Nothing has been booked in this prototype.'}</p>
        <div className="detail-actions">
        <PrimaryButton onClick={() => notify('Pending integration: joining is direct once connected. No place was booked.')}>Join activity</PrimaryButton>
        <PrimaryButton kind="secondary" onClick={() => {notify('Pending integration: saving activities is not connected yet. Nothing was saved.')}}>{isSaved ? 'Remove from saved' : 'Save activity'}</PrimaryButton>
        <PrimaryButton kind="secondary" onClick={() => go('My Circles')}>View My Circles</PrimaryButton><button className="report-link min-h-11 !text-sm" onClick={() => go('Report')}>Report activity</button>
        </div></section></div>
        <div className="detail-columns"><section><h3>What to expect</h3><p className="!text-sm">{expectations}</p></section><aside><h3>Hosted by</h3><p className="!text-sm">{activity.circle}</p></aside></div>
      </div>
    }
    if (page === 'Circle Details') return <DetailPage type="Circle" status={participationStatus} setStatus={setParticipationStatus} go={go} back={back} notify={notify} />
    if (page === 'Activity Details') return <DetailPage type="Activity" status={participationStatus} setStatus={setParticipationStatus} go={go} back={back} notify={notify} />
    if (page === 'Participation') return <ParticipationPage go={go} back={back} setStatus={setParticipationStatus} />
    if (page === 'Participation Status') return <StatusPage go={go} back={back} />
    if (page === 'Community Moments') return <MomentsFeed go={go} back={back} />
    if (page === 'Moment Details') return <MomentDetail index={momentIndex} go={go} back={back} />
    if (page === 'Attendance History') return <AttendancePage go={go} back={back} />
    if (page === 'Submit Review') return <ReviewPage go={go} back={back} />
    if (page === 'Review Submitted') return <ReviewSubmitted go={go} />
    if (page === 'Report') return <ReportPage go={go} back={back} />
    if (page === 'Report Submitted') return <div className="narrow-flow"><section className="success-state standalone"><div>!</div><span className="section-kicker">MEM-30</span><h1>Report not sent</h1><p>Pending integration: moderation intake is not connected yet. No report was submitted and no reference was issued.</p><PrimaryButton onClick={back}>Return to content</PrimaryButton><PrimaryButton kind="secondary" onClick={() => go('Home')}>Return home</PrimaryButton></section></div>
    if (page === 'Case Resolved') return <div className="narrow-flow"><section className="success-state standalone"><div>!</div><span className="section-kicker">MOD-08</span><h1>Action not recorded</h1><p>Pending integration: moderation actions are not connected yet. Nothing was saved to the audit history.</p><PrimaryButton onClick={() => go('Moderator')}>Return to moderation dashboard</PrimaryButton></section></div>
    if (page === 'My Activities') return <MyActivitiesPage go={go} />
    if (page === 'Profile') return <><ProfilePage role={role} go={go} enter={enter} notify={notify} /><section className="mt-6 flex flex-wrap gap-3" aria-label="Your participation">{['My Circles', 'My Activities'].map(item => <PrimaryButton key={item} kind="secondary" onClick={() => go(item)}>{item}</PrimaryButton>)}</section></>
    if (page === 'Settings' || page === 'Edit Profile' || page === 'Organiser Application') return <MemberFormPage page={page} go={go} back={back} notify={notify} />
    if (page === 'My Circles') return <div className="page"><span className="section-kicker">MEM-08</span><h1>My Circles</h1><p className="page-intro">Joined Circles and membership requests.</p><div className="notice-card"><Icon name="bell" /><div><b>1 membership request pending</b><p>Creative Coast usually responds within 48 hours.</p></div><button onClick={() => go('Circle Details')}>View</button></div><div className="circle-grid">{circles.map(c => <CircleCard key={c.name} circle={c} onOpen={() => go('Circle Details')} />)}</div></div>
    if (page === 'Organiser' || page === 'Moderator' || page === 'Administrator') return <Workspace role={page as Role} go={go} />
    if (managementPages.includes(page)) return <ManagementPage page={page} go={go} back={back} notify={notify} />
    return <SimplePage page={page} notify={notify} />
  }

  const activeNav = (role === 'Administrator' && adminNav.some(item => item.page === page)) ? page : navItems.some(item => item.label === page) ? page : page === 'Moment Details' ? 'Community Moments' : page === 'Discovered Activity' ? (history.at(-1) === 'My Circles' ? 'My Circles' : 'Explore') : page === 'My Participation' ? 'My Participation' : /My Circles|My Activities|Attendance|Participation/.test(page) ? 'My Circles' : page === 'Settings' ? 'Settings' : /Review|Profile|Settings/.test(page) ? 'Profile' : ''

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="logo-button" onClick={() => go('Home')}><Logo /></button>
        <nav aria-label="Primary navigation">{(role === 'Administrator' ? adminNav : memberSideNav).map(item => <button key={item.label} aria-current={activeNav === item.page ? 'page' : undefined} className={activeNav === item.page ? 'active' : ''} onClick={() => item.page === 'Notifications' ? setNotificationsOpen(true) : go(item.page)}><Icon name={item.icon} /><span>{item.label}</span>{activeNav === item.page && <i />}</button>)}</nav>
        {role !== 'Member' && <button className="workspace-entry" onClick={() => go(role)}><Icon name="shield" /><span><b>{role} workspace</b><small>Switch to management</small></span><Icon name="chevron" size={16} /></button>}
        <div className="sidebar-note"><Icon name="spark" /><b>Become an organiser</b><p>Bring people together by hosting welcoming activities in your community.</p><button onClick={() => go('Organiser Application')}>Start your application</button></div>
        <button className="sidebar-profile" onClick={() => go('Profile')}><span className="avatar small">A</span><span><b>Alex Jacobs</b><small>{role} · Swakopmund</small></span><Icon name="chevron" size={16} /></button>
      </aside>

      <div className="main-column">
        <header className="app-header">
          <button className="mobile-logo logo-button" onClick={() => go('Home')}><Logo /></button>
          <div className="desktop-title"><span>{page === 'Home' ? 'Member home' : page}</span></div>
          <div className="header-actions"><label className="role-switch"><span>View as</span><select value={role} onChange={e => enter(e.target.value as Role)}><option>Member</option><option>Organiser</option><option>Moderator</option><option>Administrator</option></select></label><button className="icon-button" aria-label="Open notifications" onClick={() => setNotificationsOpen(!notificationsOpen)}><Icon name="bell" /><i /></button><button className="mobile-avatar" aria-label="Open profile" onClick={() => go('Profile')}>A</button></div>
        </header>
        <main className="max-[760px]:!pb-[calc(96px+env(safe-area-inset-bottom))]">{renderPage()}</main>
      </div>

      <nav className="bottom-nav" aria-label="Mobile primary navigation">{navItems.map(item => <button key={item.label} aria-label={item.label} aria-current={activeNav === item.label ? 'page' : undefined} className={activeNav === item.label ? 'active' : ''} onClick={() => go(item.label)}><Icon name={item.icon} /><span className="!text-xs">{item.label}</span></button>)}</nav>

      {notificationsOpen && <><button className="scrim" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)} /><aside className="notification-panel"><div className="panel-title"><div><span className="section-kicker">MEM-21 · Stay in the loop</span><h2>Notifications</h2></div><button className="icon-button" aria-label="Close" onClick={() => setNotificationsOpen(false)}><Icon name="close" /></button></div><button className="notification unread" onClick={() => { setNotificationsOpen(false); go('Circle Details') }}><span className="notification-icon"><Icon name="users" /></span><span><b>Saturday route update</b><p>Coastal Walkers posted an announcement.</p><small>18 minutes ago</small></span></button><button className="notification" onClick={() => { setNotificationsOpen(false); go('Activity Details') }}><span className="notification-icon"><Icon name="calendar" /></span><span><b>You’re confirmed</b><p>Your place at Desert Yoga is confirmed.</p><small>Yesterday</small></span></button><button className="mark-read" onClick={() => notify('Pending integration: read status is not saved yet.')}>Mark all as read</button></aside></>}
      {toast && <div className="toast" role="status"><span>✓</span>{toast}</div>}
    </div>
  )
}
