import { getNews, getPpe } from '@/shared/server-api';
import { Cabinets } from './cabinets';
import { Hero } from './hero';
import { LatestNews } from './latest-news';
import { MapPromo } from './map-promo';
import { NearestDates } from './nearest-dates';
import { Services } from './services';

export async function HomePage() {
  const [news, ppe] = await Promise.all([getNews(), getPpe()]);

  return (
    <>
      <Hero />
      <NearestDates />
      <Services />
      <MapPromo ppeCount={ppe.length} />
      <LatestNews news={news.slice(0, 3)} />
      <Cabinets />
    </>
  );
}
