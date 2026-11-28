export function getNextHour(now = new Date()) {
  const date = new Date(now);
  date.setHours(date.getHours() + 1, 0, 0, 0);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  return `${year}-${month}-${day}T${hour}:00`;
}

export function formatAppointmentDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):00$/.exec(value);
  if (!match) return null;

  const [, year, month, day, hour] = match;
  return `${day}/${month}/${year} ${hour}:00:00`;
}

export function isFutureAppointment(value, now = new Date()) {
  return new Date(value).getTime() > now.getTime();
}

export function getAppointmentDay(value) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4}) \d{2}:\d{2}:\d{2}$/.exec(value);
  if (!match) return null;

  const [, day, month, year] = match;
  const formattedDay = `${year}-${month}-${day}`;
  if (!formatDayForApi(formattedDay)) return null;
  return formattedDay;
}

export function formatDayForApi(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  // Date ajusta fechas imposibles, así que comprobamos que no haya cambiado el día.
  if (date.getFullYear() !== Number(year) ||
      date.getMonth() + 1 !== Number(month) ||
      date.getDate() !== Number(day)) {
    return null;
  }

  return `${day}/${month}/${year}`;
}
