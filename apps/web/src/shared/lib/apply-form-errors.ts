import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { getErrorMessage, getFieldErrors } from '../api/errors';

/** Раскладывает ошибки сервера по полям формы, общую ошибку кладёт в root */
export function applyFormErrors<Values extends FieldValues>(
  setError: UseFormSetError<Values>,
  error: unknown,
) {
  const fields = Object.entries(getFieldErrors(error));

  for (const [name, message] of fields) setError(name as Path<Values>, { message });
  if (!fields.length) setError('root', { message: getErrorMessage(error) });
}
