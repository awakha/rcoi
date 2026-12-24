import { findProblems, participantInputSchema } from './participant.js';

describe('findProblems', () => {
  it('пропускает заполненного участника', () => {
    expect(findProblems({ subjects: ['RUSSIAN', 'MATH_BASE'], hasConsent: true })).toEqual([]);
  });

  it('находит все ошибки сразу', () => {
    expect(findProblems({ subjects: [], hasConsent: false })).toEqual([
      'NO_CONSENT',
      'NO_RUSSIAN',
      'NO_MATH',
    ]);
  });

  it('не разрешает две математики', () => {
    expect(
      findProblems({ subjects: ['RUSSIAN', 'MATH_BASE', 'MATH_PROFILE'], hasConsent: true }),
    ).toEqual(['TWO_MATHS']);
  });
});

describe('participantInputSchema', () => {
  it('убирает повторы и упорядочивает предметы', () => {
    const { subjects } = participantInputSchema.parse({
      className: ' 11 А ',
      subjects: ['PHYSICS', 'RUSSIAN', 'PHYSICS'],
      hasConsent: true,
    });
    expect(subjects).toEqual(['RUSSIAN', 'PHYSICS']);
  });
});
