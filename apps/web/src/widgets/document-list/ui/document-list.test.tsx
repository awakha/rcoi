import type { DocumentItem } from '@rcoi/contracts';
import { screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { renderApp } from '../../../../test/render';
import { DocumentList } from './document-list';

const updatedAt = '2026-12-22T09:00:00Z';
const DOCUMENTS: DocumentItem[] = [
  { id: 1, title: 'Заявление на участие в ЕГЭ', category: 'FORMS', updatedAt },
  { id: 2, title: 'Расписание экзаменов ГИА-9', category: 'SCHEDULE', updatedAt },
];
const getTitles = () =>
  screen.queryAllByRole('heading', { level: 2 }).map(({ textContent }) => textContent);

describe('список документов', () => {
  it('ищет по названию без учёта регистра и подсказывает, если ничего нет', async () => {
    const { user } = renderApp(<DocumentList documents={DOCUMENTS} />);
    const search = screen.getByRole('searchbox', { name: 'Название документа' });

    await user.type(search, 'РАСПИС');
    expect(getTitles()).toEqual(['Расписание экзаменов ГИА-9']);

    await user.type(search, 'ъъъ');
    expect(getTitles()).toEqual([]);
    expect(screen.getByText(/Ничего не нашлось/)).toBeInTheDocument();
  });

  it('фильтрует по разделу, выбор нельзя снять повторным нажатием', async () => {
    const { user } = renderApp(<DocumentList documents={DOCUMENTS} />);
    const forms = screen.getByRole('radio', { name: 'Бланки' });

    await user.click(forms);
    await user.click(forms);
    expect(forms).toBeChecked();
    expect(getTitles()).toEqual(['Заявление на участие в ЕГЭ']);
  });

  it('доступен с экранным диктором', async () => {
    const { container } = renderApp(<DocumentList documents={DOCUMENTS} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
