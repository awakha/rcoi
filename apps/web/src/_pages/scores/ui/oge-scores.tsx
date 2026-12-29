import { CompactTable, Note } from '@/shared/ui';
import { OGE_ROWS } from '../config/scores';
import { KeyScore } from './key-score';

const ROWS = OGE_ROWS.map(({ name, values: [pass, ...rest] }) => ({
  name,
  values: [<KeyScore key="pass">{pass}</KeyScore>, ...rest],
}));

export function OgeScores() {
  return (
    <>
      <h2>ОГЭ: баллы и отметки</h2>
      <p>
        Экзамен сдан, если отметка не ниже «3». Ниже рекомендации Рособрнадзора 2026 года:
        окончательную шкалу утверждает регион, для республики её уточнит РЦОИ.
      </p>
      <CompactTable
        caption="Первичные баллы для отметки"
        columns={['Предмет', '«3»', '«4»', '«5»']}
        rows={ROWS}
        valueWidth="20%"
      />
      <p>
        <strong>Математика:</strong> для «3» и выше хотя бы 2 балла должны быть за геометрию.{' '}
        <strong>Русский язык:</strong> за грамотность нужно не меньше 6 баллов для «4» и 9 баллов
        для «5».
      </p>
      <Note>
        Источник:{' '}
        <a href="https://doc.fipi.ru/oge/normativno-pravovye-dokumenty/02-20_25.02.2026.pdf">
          рекомендации Рособрнадзора, документ от 25.02.2026,
        </a>{' '}
        на сайте ФИПИ.
      </Note>
    </>
  );
}
