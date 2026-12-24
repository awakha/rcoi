import type { Ppe } from '@rcoi/contracts';
import { getOsmUrl, PpeFacts } from '@/entities/ppe';
import { IS_DEMO } from '@/shared/config';
import { ButtonAnchor, Dialog } from '@/shared/ui';

interface PpeCardProps {
  ppe: Ppe | null;
  onClose: () => void;
}

export function PpeCard({ ppe, onClose }: PpeCardProps) {
  if (!ppe) return null;

  return (
    <Dialog
      isOpen
      onOpenChange={onClose}
      caption="Пункт проведения экзаменов"
      title={`ППЭ ${ppe.code}`}
      description={
        <>
          <p className="text-ink">{ppe.address}</p>
          {IS_DEMO && <p>Адрес для примера, настоящий даст РЦОИ</p>}
        </>
      }
    >
      <PpeFacts ppe={ppe} />
      <ButtonAnchor href={getOsmUrl(ppe)} className="justify-self-start hover:bg-brand-light">
        Построить маршрут
      </ButtonAnchor>
    </Dialog>
  );
}
