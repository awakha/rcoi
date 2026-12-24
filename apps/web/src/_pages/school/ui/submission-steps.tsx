import type { SchoolDetails } from '@rcoi/contracts';
import { cn } from '@/shared/lib';
import { getSteps } from '../lib/get-steps';

export function SubmissionSteps({ school }: { school: SchoolDetails }) {
  return (
    <ol className="grid grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-2">
      {getSteps(school).map(({ name, state, isCurrent }) => (
        <li
          key={name}
          aria-current={isCurrent ? 'step' : undefined}
          className={cn(
            'rounded-md p-4 transition-colors duration-300',
            isCurrent ? 'bg-selected text-on-selected shadow-md' : 'bg-tint',
          )}
        >
          <span className="block font-semibold">{name}</span>
          {state}
        </li>
      ))}
    </ol>
  );
}
