import { zodResolver } from '@hookform/resolvers/zod';
import {
  DOCUMENT_CATEGORIES,
  DOCUMENT_CATEGORY_LABELS,
  type DocumentInput,
  documentInputSchema,
  type DocumentMaterial,
} from '@rcoi/contracts';
import { useForm } from 'react-hook-form';
import { useDeleteDocumentMutation, useSaveDocumentMutation } from '@/entities/material';
import { applyFormErrors, useNotify } from '@/shared/lib';
import { refreshContent } from '@/shared/content';
import { Button, Checkbox, FormError, SelectField, TextArea, TextField } from '@/shared/ui';
import { SCHEDULE_HINT, TEXT_HINT } from '../config/text-hint';
import { DeleteMaterial } from './delete-material';

const EMPTY: DocumentInput = { title: '', category: 'FORMS', body: '', isPublished: false };

interface DocumentFormProps {
  document?: DocumentMaterial;
  onSaved: () => void;
}

export function DocumentForm({ document, onSaved }: DocumentFormProps) {
  const [saveDocument] = useSaveDocumentMutation();
  const [deleteDocument] = useDeleteDocumentMutation();
  const notify = useNotify();
  const { register, handleSubmit, setError, formState } = useForm<DocumentInput>({
    resolver: zodResolver(documentInputSchema),
    defaultValues: document ?? EMPTY,
  });
  const { errors, isSubmitting } = formState;

  async function submit(input: DocumentInput) {
    try {
      await saveDocument({ id: document?.id, input }).unwrap();
      await refreshContent('documents');
      notify(input.isPublished ? 'Документ на сайте' : 'Черновик сохранён');
      onSaved();
    } catch (error) {
      applyFormErrors(setError, error);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-4">
      <TextField label="Название" error={errors.title?.message} {...register('title')} />
      <SelectField label="Раздел" error={errors.category?.message} {...register('category')}>
        {DOCUMENT_CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {DOCUMENT_CATEGORY_LABELS[category]}
          </option>
        ))}
      </SelectField>
      <TextArea
        label="Текст"
        rows={12}
        hint={`${TEXT_HINT}. ${SCHEDULE_HINT}`}
        error={errors.body?.message}
        {...register('body')}
      />
      <Checkbox {...register('isPublished')}>Показывать на сайте</Checkbox>
      <FormError message={errors.root?.message} />
      <div className="flex flex-wrap justify-between gap-3">
        <Button type="submit" isLoading={isSubmitting}>
          Сохранить
        </Button>
        {document && (
          <DeleteMaterial
            tag="documents"
            title="Удалить документ?"
            onDelete={() => deleteDocument(document.id).unwrap()}
            onDeleted={onSaved}
          />
        )}
      </div>
    </form>
  );
}
