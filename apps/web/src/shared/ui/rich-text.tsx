import { parseText } from '@rcoi/contracts';

/** Показывает текст новости. Разметка разбирается в блоки, HTML из текста не выполняется */
export function RichText({ source }: { source: string }) {
  return (
    <div className="grid max-w-[42em] gap-4 text-lg">
      {parseText(source).map((block, index) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2 key={index} className="mt-4 text-xl">
                {block.text}
              </h2>
            );
          case 'list':
            return (
              <ul key={index} className="grid list-disc gap-1 pl-6 marker:text-accent">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case 'paragraph':
            return <p key={index}>{block.text}</p>;
          case 'schedule':
            return null;
        }
      })}
    </div>
  );
}
