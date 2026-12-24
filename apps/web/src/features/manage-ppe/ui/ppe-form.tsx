import { zodResolver } from '@hookform/resolvers/zod';
import { EXAM_LABELS, EXAMS, type Ppe, type PpeInput, ppeInputSchema } from '@rcoi/contracts';
import dynamic from 'next/dynamic';
import { useForm, useWatch } from 'react-hook-form';
import { useGetMunicipalitiesQuery, useSavePpeMutation } from '@/entities/ppe';
import { applyFormErrors, useNotify } from '@/shared/lib';
import { refreshContent } from '@/shared/content';
import { Button, Checkbox, FormError, SelectField, TextField } from '@/shared/ui';
import { DeletePpe } from './delete-ppe';

const LocationPicker = dynamic(() => import('./location-picker'), { ssr: false });

const EMPTY: Partial<PpeInput> = { code: '', address: '', exams: ['EGE'], isAccessible: false };
const asNumber = { valueAsNumber: true } as const;

const toInput = ({ municipality, ...ppe }: Ppe): PpeInput => ({
  ...ppe,
  municipalityId: municipality.id,
});

interface PpeFormProps {
  ppe?: Ppe;
  onSaved: () => void;
}

export function PpeForm({ ppe, onSaved }: PpeFormProps) {
  const [savePpe] = useSavePpeMutation();
  const { data: municipalities = [] } = useGetMunicipalitiesQuery();
  const notify = useNotify();
  const { register, handleSubmit, setError, setValue, control, formState } = useForm<PpeInput>({
    resolver: zodResolver(ppeInputSchema),
    defaultValues: ppe ? toInput(ppe) : EMPTY,
  });
  const { errors, isSubmitting } = formState;
  const [municipalityId, lat, lon] = useWatch({ control, name: ['municipalityId', 'lat', 'lon'] });
  const area = municipalities.find(({ id }) => id === municipalityId);

  function setPoint(point: { lat: number; lon: number }) {
    setValue('lat', point.lat, { shouldValidate: true, shouldDirty: true });
    setValue('lon', point.lon, { shouldValidate: true, shouldDirty: true });
  }

  async function submit(input: PpeInput) {
    try {
      await savePpe({ id: ppe?.id, input }).unwrap();
      await refreshContent('ppe');
      notify(`ППЭ ${input.code} сохранён`);
      onSaved();
    } catch (error) {
      applyFormErrors(setError, error);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
        <TextField
          label="Код ППЭ"
          inputMode="numeric"
          placeholder="0601"
          error={errors.code?.message}
          {...register('code')}
        />
        <SelectField
          label="Город или район"
          error={errors.municipalityId?.message}
          {...register('municipalityId', asNumber)}
        >
          <option value="">Выберите</option>
          {municipalities.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </SelectField>
      </div>
      <TextField label="Адрес" error={errors.address?.message} {...register('address')} />
      <LocationPicker point={{ lat, lon }} area={area} onChange={setPoint} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <TextField
          label="Широта"
          type="number"
          step="any"
          error={errors.lat?.message}
          {...register('lat', asNumber)}
        />
        <TextField
          label="Долгота"
          type="number"
          step="any"
          error={errors.lon?.message}
          {...register('lon', asNumber)}
        />
        <TextField
          label="Аудитории"
          type="number"
          error={errors.rooms?.message}
          {...register('rooms', asNumber)}
        />
        <TextField
          label="Места"
          type="number"
          error={errors.seats?.message}
          {...register('seats', asNumber)}
        />
      </div>
      <fieldset>
        <legend className="font-semibold">Экзамены и условия</legend>
        <div className="flex flex-wrap gap-x-6">
          {EXAMS.map((exam) => (
            <Checkbox key={exam} value={exam} {...register('exams')}>
              {EXAM_LABELS[exam]}
            </Checkbox>
          ))}
          <Checkbox {...register('isAccessible')}>Условия для ОВЗ</Checkbox>
        </div>
        <FormError message={errors.exams?.message} />
      </fieldset>
      <FormError message={errors.root?.message} />
      <div className="flex flex-wrap justify-between gap-3">
        <Button type="submit" isLoading={isSubmitting}>
          Сохранить
        </Button>
        {ppe && <DeletePpe ppe={ppe} onDeleted={onSaved} />}
      </div>
    </form>
  );
}
