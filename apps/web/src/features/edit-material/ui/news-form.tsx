import { zodResolver } from '@hookform/resolvers/zod';
import { type NewsInput, newsInputSchema, type NewsMaterial } from '@rcoi/contracts';
import { useForm } from 'react-hook-form';
import { useDeleteNewsMutation, useSaveNewsMutation } from '@/entities/material';
import { applyFormErrors, useNotify } from '@/shared/lib';
import { refreshContent } from '@/shared/content';
import { Button, Checkbox, FormError, TextArea, TextField } from '@/shared/ui';
import { TEXT_HINT } from '../config/text-hint';
import { DeleteMaterial } from './delete-material';

const EMPTY: NewsInput = { title: '', body: '', isPublished: false };

interface NewsFormProps {
  news?: NewsMaterial;
  onSaved: () => void;
}

export function NewsForm({ news, onSaved }: NewsFormProps) {
  const [saveNews] = useSaveNewsMutation();
  const [deleteNews] = useDeleteNewsMutation();
  const notify = useNotify();
  const { register, handleSubmit, setError, formState } = useForm<NewsInput>({
    resolver: zodResolver(newsInputSchema),
    defaultValues: news ?? EMPTY,
  });
  const { errors, isSubmitting } = formState;

  async function submit(input: NewsInput) {
    try {
      await saveNews({ id: news?.id, input }).unwrap();
      await refreshContent('news');
      notify(input.isPublished ? 'Новость на сайте' : 'Черновик сохранён');
      onSaved();
    } catch (error) {
      applyFormErrors(setError, error);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-4">
      <TextField label="Заголовок" error={errors.title?.message} {...register('title')} />
      <TextArea
        label="Текст"
        rows={12}
        hint={TEXT_HINT}
        error={errors.body?.message}
        {...register('body')}
      />
      <Checkbox {...register('isPublished')}>Показывать на сайте</Checkbox>
      <FormError message={errors.root?.message} />
      <div className="flex flex-wrap justify-between gap-3">
        <Button type="submit" isLoading={isSubmitting}>
          Сохранить
        </Button>
        {news && (
          <DeleteMaterial
            tag="news"
            title="Удалить новость?"
            onDelete={() => deleteNews(news.id).unwrap()}
            onDeleted={onSaved}
          />
        )}
      </div>
    </form>
  );
}
