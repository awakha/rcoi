import { EXAM_YEAR } from '@rcoi/contracts';
import { CompactTable, Note } from '@/shared/ui';
import { UNIVERSITY_ROWS } from '../config/scores';
import { KeyScore } from './key-score';

const ROWS = UNIVERSITY_ROWS.map(({ name, values: [common, ministry, teaching] }) => ({
  name,
  values: [common, <KeyScore key="ministry">{ministry}</KeyScore>, teaching],
}));

const TERMS = [
  {
    title: 'Минимальный балл',
    text: 'Нужен по каждому предмету, чтобы участвовать в конкурсе. Известен заранее, он в таблице ниже. Вуз может поднять его.',
  },
  {
    title: 'Проходной балл',
    text: 'Сумма баллов последнего зачисленного. У каждого вуза и направления своя, меняется каждый год и известна только после зачисления.',
  },
];

const LEGEND = [
  { title: 'Общий минимум', text: 'Ниже него не может опуститься ни один вуз.' },
  { title: 'Вузы Минобрнауки', text: 'Например, ЧГУ имени А. А. Кадырова.' },
  {
    title: 'Педвузы',
    text: 'Вузы Минпросвещения, например ЧГПУ. Приказ на 2027 год пока в проекте, цифры могут измениться.',
  },
];

export function UniversityScores() {
  return (
    <>
      <h2>Поступление в вуз в {EXAM_YEAR} году</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {TERMS.map(({ title, text }) => (
          <div key={title} className="rounded-lg bg-surface p-6 shadow-sm">
            <h3 className="mb-3 text-xl">{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <CompactTable
        caption="Минимальные баллы по предметам"
        columns={['Предмет', 'Общий минимум', 'Вузы Минобр\u00ADнауки', 'Педвузы, проект']}
        rows={ROWS}
        valueWidth="22%"
      />
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-x-8 gap-y-4">
        {LEGEND.map(({ title, text }) => (
          <div key={title}>
            <dt className="font-semibold">{title}</dt>
            <dd className="text-muted">{text}</dd>
          </div>
        ))}
      </dl>
      <p>
        Базовая математика для поступления не подходит. У медицинских, аграрных и творческих вузов
        свои минимумы, их смотрите на сайте вуза.
      </p>
      <Note>
        Источники: общий минимум по данным Рособрнадзора от 16.12.2026,{' '}
        <a href="https://mel.fm/novosti/6041823-rosobrnadzor-nazval-minimalnyye-bally-yege-dlya-polucheniya-attestata-i-postupleniya-v-vuzy-v-2027-g">
          «Мел»
        </a>
        ;{' '}
        <a href="https://www.garant.ru/products/ipo/prime/doc/415383529/">
          приказ Минобрнауки от 12.11.2026 № 1010
        </a>
        , цифры по <a href="https://tass.ru/obschestvo/28424443">сообщению ТАСС</a>; проект
        Минпросвещения от 23.11.2026, <a href="https://www.interfax.ru/russia/1130873">Интерфакс</a>
        .
      </Note>
    </>
  );
}
