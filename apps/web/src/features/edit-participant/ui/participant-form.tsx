import { zodResolver } from '@hookform/resolvers/zod';
import {
  type Participant,
  type ParticipantInput,
  participantInputSchema,
  SUBJECT_LABELS,
  SUBJECTS,
} from '@rcoi/contracts';
import { useForm } from 'react-hook-form';
import { useSaveParticipantMutation } from '@/entities/participant';
import { applyFormErrors, useNotify } from '@/shared/lib';
import { Button, Checkbox, FormError, TextField } from '@/shared/ui';
import { DeleteParticipant } from './delete-participant';

const EMPTY: ParticipantInput = { className: '', subjects: ['RUSSIAN'], hasConsent: false };

interface ParticipantFormProps {
  schoolId: number;
  participant?: Participant;
  onSaved: () => void;
}

export function ParticipantForm({ schoolId, participant, onSaved }: ParticipantFormProps) {
  const [save] = useSaveParticipantMutation();
  const notify = useNotify();
  const { register, handleSubmit, setError, formState } = useForm<ParticipantInput>({
    resolver: zodResolver(participantInputSchema),
    defaultValues: participant ?? EMPTY,
  });
  const { errors, isSubmitting } = formState;

  async function submit(input: ParticipantInput) {
    try {
      const { code } = await save({ schoolId, id: participant?.id, input }).unwrap();
      notify(`Участник ${code} сохранён`);
      onSaved();
    } catch (error) {
      applyFormErrors(setError, error);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-5">
      <TextField
        label="Класс"
        placeholder="11 А"
        className="max-w-40"
        error={errors.className?.message}
        {...register('className')}
      />
      <fieldset>
        <legend className="mb-1 font-semibold">Предметы</legend>
        <div className="grid gap-x-6 sm:grid-cols-2">
          {SUBJECTS.map((subject) => (
            <Checkbox key={subject} value={subject} {...register('subjects')}>
              {SUBJECT_LABELS[subject]}
            </Checkbox>
          ))}
        </div>
      </fieldset>
      <Checkbox {...register('hasConsent')}>Есть согласие на обработку данных</Checkbox>
      <FormError message={errors.root?.message} />
      <div className="flex flex-wrap justify-between gap-3">
        <Button type="submit" isLoading={isSubmitting}>
          Сохранить
        </Button>
        {participant && <DeleteParticipant participant={participant} onDeleted={onSaved} />}
      </div>
    </form>
  );
}
