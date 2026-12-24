import { Section } from '@/shared/ui';

const STEPS = [
  {
    time: 'До экзамена',
    title: 'Узнайте адрес',
    text: 'Пункт и его адрес указаны в уведомлении, его выдаёт школа.',
  },
  {
    time: '9:00',
    title: 'Вход в пункт',
    text: 'Приезжайте заранее. Вещи и уведомление оставляют до рамки металлодетектора.',
  },
  {
    time: 'До 10:00',
    title: 'Место и инструктаж',
    text: 'Организатор проводит в аудиторию. Место назначено заранее, меняться нельзя.',
  },
  {
    time: '10:00',
    title: 'Начало экзамена',
    text: 'Опоздавших пускают, но время не продлевают и инструктаж не повторяют.',
  },
  {
    time: 'В конце',
    title: 'Сдайте работу',
    text: 'Закончить можно раньше. Бланки, задания и черновики остаются у организатора.',
  },
];

export function ExamDay() {
  return (
    <Section id="day">
      <h2>Как проходит экзамен</h2>
      <ol className="grid gap-6 md:grid-cols-5">
        {STEPS.map(({ time, title, text }) => (
          <li key={title} className="reveal border-t-3 border-accent pt-4">
            <span className="font-semibold text-accent">{time}</span>
            <h3 className="mt-1 mb-2 text-lg leading-snug tracking-normal">{title}</h3>
            <p className="text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
