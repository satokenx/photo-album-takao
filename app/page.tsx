import Hero from '@/components/Hero';
import Tabs from '@/components/Tabs';
import { album, tabs } from '@/content/album';

export default function Page() {
  return (
    <>
      <Hero />
      <Tabs tabs={tabs} />
      <footer className="footer">
        <p className="footer-title">{album.title}</p>
        <p>{album.dateLabel}　{album.place}</p>
      </footer>
    </>
  );
}
