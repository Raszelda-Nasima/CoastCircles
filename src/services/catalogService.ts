import {
  activities,
  activityDescriptions,
  analyticsData,
  applicationDetail,
  attendanceHistory,
  attendanceRoster,
  caseDetail,
  circles,
  managementRows,
  moments,
  notifications,
  participation,
  workspaceContent,
} from '../mocks/catalog'

// Service layer. Each call resolves with the shape the ASP.NET Core API will return, so
// components depend on these functions, not on the mock data.
const latencyMs = 200

const delay = () => new Promise((resolve) => setTimeout(resolve, latencyMs))

export async function listActivities() {
  await delay()
  return structuredClone(activities)
}

export async function getActivity(id: string) {
  await delay()
  const found = activities.find((item) => item.id === id)
  if (!found) throw new Error(`Activity not found: ${id}`)
  return { ...found, ...activityDescriptions[id] }
}

export async function listCircles() {
  await delay()
  return structuredClone(circles)
}

export async function getCircle(id: string) {
  await delay()
  const found = circles.find((item) => item.id === id)
  if (!found) throw new Error(`Circle not found: ${id}`)
  return structuredClone(found)
}

export async function listMoments() {
  await delay()
  return structuredClone(moments)
}

export async function getMoment(id: string) {
  await delay()
  const found = moments.find((item) => item.id === id)
  if (!found) throw new Error(`Moment not found: ${id}`)
  return structuredClone(found)
}

export async function listNotifications() {
  await delay()
  return structuredClone(notifications)
}

export async function getWorkspace(role: keyof typeof workspaceContent) {
  await delay()
  return structuredClone(workspaceContent[role])
}

export async function listManagement(screen: string) {
  await delay()
  return structuredClone(managementRows[screen] ?? [])
}

export async function getCase() {
  await delay()
  return structuredClone(caseDetail)
}

export async function getApplication() {
  await delay()
  return structuredClone(applicationDetail)
}

export async function getAnalytics() {
  await delay()
  return structuredClone(analyticsData)
}

export async function getAttendance() {
  await delay()
  return { history: structuredClone(attendanceHistory), roster: [...attendanceRoster] }
}

export async function getParticipation() {
  await delay()
  return structuredClone(participation)
}
