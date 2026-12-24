import { getMunicipalities, getPpe } from '@/shared/server-api';
import { Page } from '@/shared/ui';
import { PpeExplorer } from '@/widgets/ppe-explorer';

export async function MapPage() {
  const [ppe, municipalities] = await Promise.all([getPpe(), getMunicipalities()]);

  return (
    <Page>
      <h1>Карта ППЭ</h1>
      <PpeExplorer ppe={ppe} municipalities={municipalities} />
    </Page>
  );
}
