import type { PpeImportResult } from '@rcoi/contracts';

export function ImportResult({
  result: { created, updated, errors },
}: {
  result: PpeImportResult;
}) {
  if (!errors.length) {
    return (
      <p role="status" className="rounded-md bg-tint p-4 font-semibold">
        Готово. Добавлено: {created}, обновлено: {updated}.
      </p>
    );
  }

  return (
    <div role="alert" className="grid gap-2 rounded-md bg-alert-tint p-4">
      <p className="font-semibold text-alert">
        Файл не загружен, перечень не изменился. Исправьте строки:
      </p>
      <ul className="max-h-72 overflow-auto">
        {errors.map(({ row, messages }) => (
          <li key={row}>
            Строка {row}: {messages.join('; ')}
          </li>
        ))}
      </ul>
    </div>
  );
}
