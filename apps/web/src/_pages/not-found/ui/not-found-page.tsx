import { ROUTES } from '@/shared/config';
import { ButtonLink, Lead, Page } from '@/shared/ui';

export function NotFoundPage() {
  return (
    <Page className="justify-items-start py-section">
      <h1>Такой страницы нет</h1>
      <Lead>Возможно, она переехала или в адресе опечатка.</Lead>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={ROUTES.home}>На главную</ButtonLink>
        <ButtonLink variant="outline" href={ROUTES.documents}>
          Документы
        </ButtonLink>
      </div>
    </Page>
  );
}
