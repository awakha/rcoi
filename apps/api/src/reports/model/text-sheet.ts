import { type Exam, EXAM_SCHEDULE, parseText } from '@rcoi/contracts';
import type { Sheet, SheetBlock, TableBlock } from './sheet.js';

/** Превращает текст документа в файл. Расписание подставляется из общих данных сайта */
export function textToSheet(title: string, body: string): Sheet {
  const blocks = parseText(body).flatMap((block): SheetBlock[] =>
    block.type === 'schedule' ? createSchedule(block.exam) : [block],
  );
  return { title, blocks };
}

function createSchedule(exam: Exam): TableBlock[] {
  const { days, periods } = EXAM_SCHEDULE[exam];

  return [
    {
      type: 'table',
      columns: [
        { header: 'Дата', width: 2 },
        { header: 'День недели', width: 2 },
        { header: 'Предмет', width: 4 },
        { header: 'Длительность', width: 3 },
      ],
      rows: days.flatMap(({ label, weekday, subjects }) =>
        subjects.map(({ name, duration }) => [label, weekday, name, duration]),
      ),
    },
    {
      type: 'table',
      columns: [
        { header: 'Другие сроки', width: 1 },
        { header: 'Даты', width: 1 },
      ],
      rows: periods.map(({ name, dates }) => [name, dates]),
    },
  ];
}
