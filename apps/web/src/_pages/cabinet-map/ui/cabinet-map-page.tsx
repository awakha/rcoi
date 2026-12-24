import { getMunicipalities, getPpe } from '@/shared/server-api';
import { WorkspaceHeader } from '@/shared/ui';
import { PpeExplorer } from '@/widgets/ppe-explorer';

export async function CabinetMapPage() {
  const [ppe, municipalities] = await Promise.all([getPpe(), getMunicipalities()]);

  return (
    <>
      <WorkspaceHeader title="Карта ППЭ" />
      <PpeExplorer ppe={ppe} municipalities={municipalities} />
    </>
  );
}
