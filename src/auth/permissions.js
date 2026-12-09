// Frontend permission helpers. They reflect permissions supplied on the user object (spec 9.1).
// They are not security enforcement; the ASP.NET Core backend remains the authority.

export function hasActiveOrganiserAppointment(user) {
  return Boolean(user?.organiserAppointments?.some((appointment) => appointment.status === 'active'));
}

export function isAdministrator(user) {
  return Boolean(user?.roles?.includes('administrator'));
}

export function getOrganiserCircles(user) {
  return (user?.organiserAppointments ?? []).filter((appointment) => appointment.status === 'active');
}
