'use client';

import type { Ppe } from '@rcoi/contracts';
import { Dialog, type DialogState } from '@/shared/ui';
import { PpeForm } from './ppe-form';

interface PpeDialogProps extends DialogState {
  /** Без пункта форма создаёт новый */
  ppe?: Ppe;
}

export function PpeDialog({ ppe, ...dialog }: PpeDialogProps) {
  return (
    <Dialog
      {...dialog}
      caption="Пункт проведения экзаменов"
      title={ppe ? `ППЭ ${ppe.code}` : 'Новый ППЭ'}
      className="max-w-200"
    >
      <PpeForm ppe={ppe} onSaved={() => dialog.onOpenChange(false)} />
    </Dialog>
  );
}
