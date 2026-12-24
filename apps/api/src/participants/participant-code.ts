const REGION = '20';

/** Код участника: регион, школа, номер внутри школы. Например 20-0147-01 */
export function formatParticipantCode(schoolId: number, number: number): string {
  return [REGION, String(schoolId).padStart(4, '0'), String(number).padStart(2, '0')].join('-');
}
