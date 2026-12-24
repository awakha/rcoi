import { addProtocol, setWorkerUrl } from 'maplibre-gl';
import { Protocol } from 'pmtiles';

/** Карта лежит одним файлом на нашем сервере, браузер скачивает из него только видимую часть */
addProtocol('pmtiles', new Protocol().tile);
setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href);
