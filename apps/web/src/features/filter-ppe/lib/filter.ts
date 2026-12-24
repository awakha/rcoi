import { EXAMS, type Exam, type Ppe } from '@rcoi/contracts';

export interface PpeFilter {
  /** Район. null означает всю республику */
  areaId: number | null;
  exam: Exam | null;
  accessibleOnly: boolean;
}

/** Фильтр живёт в адресе страницы: ссылку на нужный район можно отправить */
export function parseFilter(params: URLSearchParams): PpeFilter {
  const exam = params.get('exam');
  return {
    areaId: Number(params.get('area')) || null,
    exam: EXAMS.find((item) => item === exam) ?? null,
    accessibleOnly: params.has('accessible'),
  };
}

export function toSearch({ areaId, exam, accessibleOnly }: PpeFilter): string {
  const params = new URLSearchParams();
  if (areaId) params.set('area', String(areaId));
  if (exam) params.set('exam', exam);
  if (accessibleOnly) params.set('accessible', '1');
  return params.size ? `?${params}` : '';
}

/** Проверяет всё, кроме района: точки других районов остаются на карте */
export function matchesFilter(ppe: Ppe, { exam, accessibleOnly }: PpeFilter): boolean {
  return (!exam || ppe.exams.includes(exam)) && (!accessibleOnly || ppe.isAccessible);
}
