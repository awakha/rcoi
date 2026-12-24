import type { SchoolDetails } from '@rcoi/contracts';

export function ReturnNotice({ school: { status, reviewComment } }: { school: SchoolDetails }) {
  if (status !== 'RETURNED' || !reviewComment) return null;

  return (
    <section className="rounded-lg bg-alert-tint p-6">
      <h2 className="mb-1 text-lg text-alert">Муниципалитет вернул данные</h2>
      <p>{reviewComment}</p>
    </section>
  );
}
