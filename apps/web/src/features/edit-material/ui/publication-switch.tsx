'use client';

import {
  type Material,
  usePublishDocumentMutation,
  usePublishNewsMutation,
} from '@/entities/material';
import { useContentAction } from '@/shared/content';
import { Switch } from '@/shared/ui';

export function PublicationSwitch({
  material: { kind, id, title, isPublished },
}: {
  material: Material;
}) {
  const [publishNews, newsState] = usePublishNewsMutation();
  const [publishDocument, documentState] = usePublishDocumentMutation();
  const run = useContentAction(kind === 'news' ? 'news' : 'documents');
  const publish = kind === 'news' ? publishNews : publishDocument;

  return (
    <Switch
      name={`Показывать на сайте: ${title}`}
      labels={['На сайте', 'Черновик']}
      isOn={isPublished}
      isDisabled={newsState.isLoading || documentState.isLoading}
      onChange={(next) => run(() => publish({ id, isPublished: next }).unwrap())}
    />
  );
}
