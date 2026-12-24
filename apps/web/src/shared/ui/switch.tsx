'use client';

import { Switch as Primitive } from 'radix-ui';

interface SwitchProps {
  isOn: boolean;
  onChange: (isOn: boolean) => void;
  labels: readonly [on: string, off: string];
  /** К чему относится переключатель, для экранного диктора */
  name: string;
  isDisabled?: boolean;
}

export function Switch({ isOn, onChange, labels: [on, off], name, isDisabled }: SwitchProps) {
  return (
    <Primitive.Root
      checked={isOn}
      onCheckedChange={onChange}
      disabled={isDisabled}
      aria-label={name}
      className="group inline-flex min-h-11 items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="flex h-6.5 w-11 rounded-full bg-field p-[3px] transition-colors duration-180 group-data-[state=checked]:bg-brand">
        <Primitive.Thumb className="size-5 rounded-full bg-white transition-transform duration-200 ease-out data-[state=checked]:translate-x-4.5" />
      </span>
      {isOn ? on : off}
    </Primitive.Root>
  );
}
