import HomeClient from './HomeClient';
import Image from 'next/image';
import Link from 'next/link';
import { getBlogEntries } from './blog/blogCatalog';
import { getGuideTopic } from '@/lib/guide-topics';
import s from './HomeGuides.module.css';

// Starting points answer broad visitor decisions; publication order alone does
// not decide which article represents ITO on the homepage.
const startingPoints = [
  'istanbul-museum-access-planning-checklist',
  'medical-travel-turkey-planning-checklist',
  'cappadocia-where-to-stay-base-town',
  'istanbul-ferry-cancellations-bad-weather',
];

export default function Home() {
  const entries = getBlogEntries();
  const selected = startingPoints.flatMap(slug => {
    const entry = entries.find(article => article.slug === slug);
    return entry ? [entry] : [];
  });
  const photos = ['/images/heritage-bluemosque-800x1000.jpg', '/images/home/galata-tower.jpg', '/images/dest/cappadocia.jpg', '/images/dest/istanbul.jpg'];
  const labels = ['Plan your Istanbul museum visits', 'Prepare for a health journey', 'Choose your Cappadocia base', 'Have a plan for ferry cancellations'];
  return <HomeClient journal={<section className={s.guides} id="journal" aria-labelledby="home-guides-title">
    <div className={s.heading} data-reveal><div><p>Useful before you go</p><h2 id="home-guides-title">A clearer choice.<br /><span>Before you travel.</span></h2></div><Link href="/blog">Search all guides</Link></div>
    <div className={s.grid}>{selected.map((article, index) => <Link key={article.slug} href={`/blog/${article.slug}`} className={s.card}>
      <div className={s.photo}><Image src={photos[index]} alt="" fill sizes="(max-width: 600px) 75vw, (max-width: 900px) 45vw, 25vw" style={{ objectFit: 'cover' }} /><span>Read the guide</span></div>
      <p className={s.category}>{getGuideTopic(article).label}</p><h3>{labels[index]}</h3><p className={s.excerpt}>{article.excerpt}</p>
    </Link>)}</div>
    <form action="/blog" method="get" className={s.search}><label htmlFor="home-guide-search">A question about Türkiye?</label><div><input id="home-guide-search" type="search" name="q" placeholder="Try Istanbul, recovery or airport transfers" /><button type="submit">Find a guide</button></div></form>
  </section>} />;
}
