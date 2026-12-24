import type { LoginInput } from '@rcoi/contracts';
import { Button } from '@/shared/ui';

/** Те же записи создаёт сервер в seed/demo/users.ts, только вне рабочего режима */
const PASSWORD = 'demo-rcoi-2027';
const ACCOUNTS = [
  { login: 'ministry', label: 'Министерство' },
  { login: 'gudermes', label: 'Муниципалитет' },
  { login: 'school7', label: 'Школа' },
  { login: 'operator', label: 'Редактор' },
  { login: 'admin', label: 'Администратор' },
] as const;

interface DemoAccountsProps {
  onSelect: (input: LoginInput) => void;
}

export function DemoAccounts({ onSelect }: DemoAccountsProps) {
  return (
    <section aria-labelledby="demo-title" className="grid gap-3 rounded-lg bg-tint p-4">
      <h2 id="demo-title" className="text-base">
        Демоверсия: войти сразу как
      </h2>
      <div className="flex flex-wrap gap-2">
        {ACCOUNTS.map(({ login, label }) => (
          <Button
            key={login}
            variant="quiet"
            size="sm"
            onClick={() => onSelect({ login, password: PASSWORD })}
          >
            {label}
          </Button>
        ))}
      </div>
    </section>
  );
}
