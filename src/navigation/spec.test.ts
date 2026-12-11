import { describe, expect, it } from 'vitest'
import { ADMIN_NAV, MAX_ORGANISER_APPOINTMENTS, MEMBER_NAV, ROLES, canHoldAnotherAppointment } from './spec'

describe('member bottom navigation', () => {
  it('has exactly the five spec items in order', () => {
    expect(MEMBER_NAV.map((item) => item.label)).toEqual(['Home', 'Explore', 'Community Moments', 'My Circles', 'Profile'])
  })
})

describe('administrator navigation', () => {
  it('lists the full spec set in order', () => {
    expect(ADMIN_NAV.map((item) => item.label)).toEqual([
      'Overview',
      'Circle Applications',
      'Organiser Applications',
      'Organiser Management',
      'Members',
      'Activities',
      'Reports and Moderation',
      'Announcements',
      'Metrics and Analytics',
      'Audit History',
      'Platform Settings',
    ])
  })

  it('gives every item a destination page', () => {
    expect(ADMIN_NAV.every((item) => item.page.length > 0)).toBe(true)
  })
})

describe('organiser appointment limit', () => {
  it('caps active appointments at three Circles', () => {
    expect(MAX_ORGANISER_APPOINTMENTS).toBe(3)
    expect(canHoldAnotherAppointment(2)).toBe(true)
    expect(canHoldAnotherAppointment(3)).toBe(false)
  })
})

describe('roles', () => {
  it('keeps Moderator as a fourth role', () => {
    expect(ROLES).toEqual(['Member', 'Organiser', 'Moderator', 'Administrator'])
  })
})
