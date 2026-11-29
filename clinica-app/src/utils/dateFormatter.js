import { addHours, format, isAfter, isValid, parse, startOfHour } from 'date-fns';
import { es } from 'date-fns/locale';

const API_DATE_FORMAT = 'dd/MM/yyyy';
const API_DATE_TIME_FORMAT = 'dd/MM/yyyy HH:mm:ss';
const INPUT_DATE_FORMAT = 'yyyy-MM-dd';
const INPUT_DATE_TIME_FORMAT = "yyyy-MM-dd'T'HH:mm";

function parseDate(value, dateFormat) {
  if (!value) return null;

  const date = parse(value, dateFormat, new Date());
  if (!isValid(date) || format(date, dateFormat) !== value) return null;

  return date;
}

export function getNextHour(now = new Date()) {
  return format(addHours(startOfHour(now), 1), INPUT_DATE_TIME_FORMAT);
}

export function formatAppointmentDate(value) {
  const date = parseDate(value, INPUT_DATE_TIME_FORMAT);
  if (!date || format(date, 'mm') !== '00') return null;

  return format(date, API_DATE_TIME_FORMAT);
}

export function isFutureAppointment(value, now = new Date()) {
  const date = parseDate(value, INPUT_DATE_TIME_FORMAT);
  return date !== null && isAfter(date, now);
}

export function getAppointmentDay(value) {
  const date = parseDate(value, API_DATE_TIME_FORMAT);
  return date ? format(date, INPUT_DATE_FORMAT) : null;
}

export function formatDayForApi(value) {
  const date = parseDate(value, INPUT_DATE_FORMAT);
  return date ? format(date, API_DATE_FORMAT) : null;
}

export function formatApiDateTime(value) {
  const date = parseDate(value, API_DATE_TIME_FORMAT);
  return date ? format(date, 'dd/MM/yyyy HH:mm') : value || '';
}

export function formatProfileDate(value) {
  const date = parseDate(value, API_DATE_FORMAT);
  return date
    ? format(date, "d 'de' MMMM 'de' yyyy", { locale: es })
    : value || '';
}
