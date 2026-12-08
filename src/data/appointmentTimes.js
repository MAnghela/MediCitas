export const APPOINTMENT_DURATION_MINUTES = 30;

export const APPOINTMENT_TIMES = Array.from({ length: 18 }, (_, index) => {
  const totalMinutes = 8 * 60 + index * APPOINTMENT_DURATION_MINUTES;
  const hour24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const hour12 = hour24 % 12 || 12;
  const period = hour24 < 12 ? 'a. m.' : 'p. m.';
  return `${String(hour12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
});

export function isAppointmentTime(value) {
  return typeof value === 'string' && APPOINTMENT_TIMES.includes(value.trim());
}
