import { EXAM_YEAR } from '@rcoi/contracts';
import { CompactTable, Note } from '@/shared/ui';
import { PASS_ROWS, REQUIRED_SCORES } from '../config/scores';
import { KeyScore } from './key-score';

const ROWS = PASS_ROWS.map(({ name, values }) => ({
  name,
  values: values.map((value) => <KeyScore key={name}>{value}</KeyScore>),
}));

export function PassScores() {
  return (
    <>
      <h2>ЕГЭ {EXAM_YEAR}: минимум для аттестата</h2>
      <p>Для аттестата обязательны русский язык и математика: базовая или профильная, на выбор.</p>
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-4">
        {REQUIRED_SCORES.map(({ name, value, unit }) => (
          <div key={name} className="rounded-lg bg-surface p-6 shadow-sm">
            <dt className="font-semibold">{name}</dt>
            <dd className="mt-2 text-3xl font-semibold tracking-tight text-accent">
              {value}{' '}
              <span className="text-base font-normal tracking-normal text-muted">{unit}</span>
            </dd>
          </div>
        ))}
      </dl>
      <CompactTable
        caption="Предметы по выбору"
        columns={['Предмет', 'Минимум, чтобы сдать']}
        rows={ROWS}
        valueWidth="60%"
      />
      <Note>
        Тестовые баллы по шкале до 100. Источник: данные Рособрнадзора от 16.12.2026 по сообщениям{' '}
        <a href="https://www.interfax.ru/russia/1136054">Интерфакса</a> и{' '}
        <a href="https://tass.ru/obschestvo/28423853">ТАСС</a>.
      </Note>
    </>
  );
}
