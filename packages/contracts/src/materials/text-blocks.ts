import { EXAM_LABELS, EXAMS, type Exam } from '../exams/subjects.js';

/**
 * Простая разметка для новостей и документов:
 * «## » в начале строки даёт подзаголовок, «- » пункт списка, пустая строка делит абзацы,
 * строка «[расписание ЕГЭ]» или «[расписание ОГЭ]» вставляет таблицу экзаменов.
 */
export type TextBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'schedule'; exam: Exam };

function findSchedule(line: string): Exam | undefined {
  return EXAMS.find((exam) => line === `[расписание ${EXAM_LABELS[exam]}]`);
}

export function parseText(source: string): TextBlock[] {
  const blocks: TextBlock[] = [];
  let canContinue = false;

  for (const line of source.split(/\r?\n/).map((item) => item.trim())) {
    const last = blocks.at(-1);
    const exam = findSchedule(line);

    if (!line) {
      canContinue = false;
      continue;
    }

    if (exam) {
      blocks.push({ type: 'schedule', exam });
    } else if (line.startsWith('## ')) {
      blocks.push({ type: 'heading', text: line.slice(3) });
    } else if (line.startsWith('- ')) {
      if (canContinue && last?.type === 'list') last.items.push(line.slice(2));
      else blocks.push({ type: 'list', items: [line.slice(2)] });
    } else if (canContinue && last?.type === 'paragraph') {
      last.text += ` ${line}`;
    } else {
      blocks.push({ type: 'paragraph', text: line });
    }
    canContinue = true;
  }

  return blocks;
}
