import type { IssuedPassword as Issued } from '@rcoi/contracts';
import { useNotify } from '@/shared/lib';
import { Button } from '@/shared/ui';

/** Пароль показывается один раз: сервер хранит только его хеш */
export function IssuedPassword({ issued: { user, password } }: { issued: Issued }) {
  const notify = useNotify();

  async function copy() {
    try {
      await navigator.clipboard.writeText(`Логин: ${user.login}\nПароль: ${password}`);
      notify('Логин и пароль скопированы');
    } catch {
      notify('Скопируйте пароль вручную: браузер не дал доступ к буферу', 'error');
    }
  }

  return (
    <div className="grid gap-4">
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 rounded-md bg-tint p-4">
        <dt className="text-muted">Логин</dt>
        <dd className="font-semibold">{user.login}</dd>
        <dt className="text-muted">Пароль</dt>
        <dd className="font-semibold">{password}</dd>
      </dl>
      <p>Запишите пароль сейчас: после закрытия окна посмотреть его нельзя, только выдать новый.</p>
      <Button variant="outline" onClick={copy} className="justify-self-start">
        Скопировать
      </Button>
    </div>
  );
}
