const TIME_ZONE = 'Europe/Moscow';

const dayFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  timeZone: TIME_ZONE,
});
const fullFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: TIME_ZONE });
const timeFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: TIME_ZONE,
});
const isoFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: TIME_ZONE });

/** 22 декабря */
export const formatDay = (value: string) => dayFormat.format(new Date(value));
/** 22 декабря 2026 г. */
export const formatFullDate = (value: string) => fullFormat.format(new Date(value));
/** 22 декабря, 14:20 */
export const formatDateTime = (value: string) =>
  timeFormat.format(new Date(value)).replace(' в ', ', ');
/** Сегодняшний день по Москве в виде 2026-12-22 */
export const getToday = (now = new Date()) => isoFormat.format(now);
