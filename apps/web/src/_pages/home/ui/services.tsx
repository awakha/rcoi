import Link from 'next/link';
import { ArrowIcon, Section, Tabs, TabsList, TabsPanel, TabsTrigger } from '@/shared/ui';
import { SERVICE_GROUPS } from '../config/services';

export function Services() {
  return (
    <Section tone="tint" aria-labelledby="services-title">
      <h2 id="services-title">Что вам нужно?</h2>
      <Tabs defaultValue={SERVICE_GROUPS[0]?.id} className="grid gap-6">
        <TabsList aria-labelledby="services-title">
          {SERVICE_GROUPS.map(({ id, title }) => (
            <TabsTrigger key={id} value={id}>
              {title}
            </TabsTrigger>
          ))}
        </TabsList>
        {SERVICE_GROUPS.map(({ id, links }) => (
          <TabsPanel key={id} value={id} className="grid gap-x-12 md:grid-cols-3">
            {links.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="group flex min-h-16 items-center justify-between gap-4 border-b border-line-strong text-lg font-medium transition-colors duration-180 hover:border-accent hover:text-accent"
              >
                {label}
                <ArrowIcon className="shrink-0 text-accent transition-transform duration-180 group-hover:translate-x-1" />
              </Link>
            ))}
          </TabsPanel>
        ))}
      </Tabs>
    </Section>
  );
}
