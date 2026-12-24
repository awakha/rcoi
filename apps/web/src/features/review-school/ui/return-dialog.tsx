import { zodResolver } from '@hookform/resolvers/zod';
import { type ReturnSchoolInput, returnSchoolSchema } from '@rcoi/contracts';
import { useForm } from 'react-hook-form';
import { useReturnSchoolMutation } from '@/entities/school';
import { applyFormErrors, useNotify } from '@/shared/lib';
import { Button, Dialog, type DialogState, FormError, TextArea } from '@/shared/ui';

interface ReturnDialogProps extends DialogState {
  schoolId: number;
  schoolName: string;
}

export function ReturnDialog({ schoolId, schoolName, ...dialog }: ReturnDialogProps) {
  const [returnSchool] = useReturnSchoolMutation();
  const notify = useNotify();
  const { register, handleSubmit, setError, reset, formState } = useForm<ReturnSchoolInput>({
    resolver: zodResolver(returnSchoolSchema),
    defaultValues: { comment: '' },
  });
  const { errors, isSubmitting } = formState;

  async function send({ comment }: ReturnSchoolInput) {
    try {
      await returnSchool({ id: schoolId, comment }).unwrap();
      reset();
      dialog.onOpenChange(false);
      notify(`Данные возвращены: ${schoolName}`);
    } catch (error) {
      applyFormErrors(setError, error);
    }
  }

  return (
    <Dialog
      {...dialog}
      title="Вернуть данные школе"
      description={`${schoolName} увидит ваш комментарий и сможет исправить данные.`}
      className="max-w-140"
    >
      <form noValidate onSubmit={handleSubmit(send)} className="grid gap-4">
        <TextArea
          label="Что нужно исправить"
          rows={4}
          error={errors.comment?.message}
          {...register('comment')}
        />
        <FormError message={errors.root?.message} />
        <Button type="submit" isLoading={isSubmitting} className="justify-self-start">
          Вернуть школе
        </Button>
      </form>
    </Dialog>
  );
}
