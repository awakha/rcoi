import { EXAM_SCHEDULE } from './schedule.js';
import { getUpcomingDates, KEY_DATES } from './key-dates.js';

const weekdayOf = (date: string) =>
  new Intl.DateTimeFormat('ru-RU', { weekday: 'long', timeZone: 'UTC' }).format(new Date(date));

describe('даты', () => {
  it('показывает ближайшие, включая сегодняшнюю', () => {
    expect(getUpcomingDates('2027-02-03', 2).map(({ date }) => date)).toEqual([
      '2027-02-03',
      '2027-02-10',
    ]);
  });

  it('возвращает пустой список после конца года', () => {
    expect(getUpcomingDates('2028-01-01')).toEqual([]);
  });

  it('идут по порядку', () => {
    const dates = KEY_DATES.map(({ date }) => date);
    expect(dates).toEqual([...dates].sort());
  });

  it.each([...KEY_DATES, ...EXAM_SCHEDULE.EGE.days, ...EXAM_SCHEDULE.OGE.days])(
    '$date: день недели $weekday',
    ({ date, weekday }) => {
      expect(weekday.startsWith(weekdayOf(date))).toBe(true);
    },
  );
});
