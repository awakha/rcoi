'use client';

import 'maplibre-gl/dist/maplibre-gl.css';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/shared/lib';
import { useMapInstance } from './use-map-instance';
import { MapContext } from './map-context';

interface BaseMapProps {
  /** Что показывает карта, для экранного диктора */
  title: string;
  children?: ReactNode;
  className?: string;
}

/** Карта республики. Точки и другое содержимое передаются внутрь */
export function BaseMap({ title, children, className }: BaseMapProps) {
  const container = useRef<HTMLDivElement>(null);
  const { map, isSupported } = useMapInstance(container, title);

  return (
    <div className={cn('relative isolate bg-map', className)}>
      <div ref={container} className="group/map absolute! inset-0" />
      {!isSupported && (
        <p role="status" className="absolute inset-0 grid place-items-center p-6 text-center">
          Браузер не смог показать карту. Весь перечень есть в списке рядом.
        </p>
      )}
      {map && <MapContext value={map}>{children}</MapContext>}
    </div>
  );
}
