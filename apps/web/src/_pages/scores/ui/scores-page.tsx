import { ROUTES } from '@/shared/config';
import {
  ButtonLink,
  Callout,
  Container,
  Lead,
  Page,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTrigger,
} from '@/shared/ui';
import { OgeScores } from './oge-scores';
import { PassScores } from './pass-scores';
import { UniversityScores } from './university-scores';

const PANELS = [
  { value: 'pass', label: 'Сдать ЕГЭ', Panel: PassScores },
  { value: 'university', label: 'Поступить в вуз', Panel: UniversityScores },
  { value: 'oge', label: 'Сдать ОГЭ', Panel: OgeScores },
];

export function ScoresPage() {
  return (
    <>
      <Tabs defaultValue="pass">
        <Page className="pb-8">
          <h1>Сколько баллов нужно</h1>
          <Lead>
            Чтобы сдать экзамен и чтобы поступить в вуз, нужны разные баллы. Выберите свой случай.
          </Lead>
          <TabsList aria-label="Для чего нужны баллы">
            {PANELS.map(({ value, label }) => (
              <TabsTrigger key={value} value={value}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Page>
        <div className="bg-tint py-section">
          <Container>
            {PANELS.map(({ value, Panel }) => (
              <TabsPanel key={value} value={value} className="grid gap-6">
                <Panel />
              </TabsPanel>
            ))}
          </Container>
        </div>
      </Tabs>
      <Callout
        title="Уже сдали?"
        action={
          <ButtonLink variant="white" href={`${ROUTES.exams}#results`}>
            Результаты и апелляция
          </ButtonLink>
        }
      >
        Посмотрите свои баллы и узнайте, как подать апелляцию, если не согласны с результатом.
      </Callout>
    </>
  );
}
