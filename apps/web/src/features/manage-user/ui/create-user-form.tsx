import { zodResolver } from '@hookform/resolvers/zod';
import {
  type CreateUserInput,
  createUserSchema,
  type IssuedPassword,
  ROLE_LABELS,
  ROLES,
} from '@rcoi/contracts';
import { useForm, useWatch } from 'react-hook-form';
import { useGetMunicipalitiesQuery } from '@/entities/ppe';
import { useCreateUserMutation, useGetSchoolOptionsQuery } from '@/entities/user';
import { applyFormErrors } from '@/shared/lib';
import { Button, FormError, SelectField, TextField } from '@/shared/ui';

const toId = (value: string) => Number(value) || null;

interface CreateUserFormProps {
  onCreated: (issued: IssuedPassword) => void;
}

export function CreateUserForm({ onCreated }: CreateUserFormProps) {
  const [createUser] = useCreateUserMutation();
  const { data: municipalities = [] } = useGetMunicipalitiesQuery();
  const { data: schools = [] } = useGetSchoolOptionsQuery();
  const { register, handleSubmit, setError, control, formState } = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { login: '', name: '', role: 'SCHOOL', municipalityId: null, schoolId: null },
  });
  const { errors, isSubmitting } = formState;
  const [role, municipalityId] = useWatch({ control, name: ['role', 'municipalityId'] });
  const areaSchools = schools.filter((school) => school.municipalityId === municipalityId);

  async function create(input: CreateUserInput) {
    try {
      onCreated(await createUser(input).unwrap());
    } catch (error) {
      applyFormErrors(setError, error);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(create)} className="grid gap-4">
      <SelectField label="Роль" error={errors.role?.message} {...register('role')}>
        {ROLES.map((value) => (
          <option key={value} value={value}>
            {ROLE_LABELS[value]}
          </option>
        ))}
      </SelectField>
      {(role === 'MUNICIPALITY' || role === 'SCHOOL') && (
        <SelectField
          label="Город или район"
          error={errors.municipalityId?.message}
          {...register('municipalityId', { setValueAs: toId })}
        >
          <option value="">Выберите</option>
          {municipalities.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </SelectField>
      )}
      {role === 'SCHOOL' && (
        <SelectField
          label="Школа"
          disabled={!areaSchools.length}
          error={errors.schoolId?.message}
          {...register('schoolId', { setValueAs: toId })}
        >
          <option value="">{municipalityId ? 'Выберите' : 'Сначала выберите район'}</option>
          {areaSchools.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </SelectField>
      )}
      <TextField
        label="Организация или должность"
        error={errors.name?.message}
        {...register('name')}
      />
      <TextField
        label="Логин"
        hint="Латинские буквы, цифры, точка или дефис"
        autoComplete="off"
        autoCapitalize="none"
        error={errors.login?.message}
        {...register('login')}
      />
      <FormError message={errors.root?.message} />
      <Button type="submit" isLoading={isSubmitting} className="justify-self-start">
        Создать
      </Button>
    </form>
  );
}
