'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Tab } from '@/content/album';
import Story from './Story';
import Lightbox from './Lightbox';

export default function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const [box, setBox] = useState<number | null>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const read = () => {
      const m = /^#tab-(\d+)$/.exec(window.location.hash);
      const n = m ? Number(m[1]) - 1 : 0;
      setActive(n >= 0 && n < tabs.length ? n : 0);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [tabs.length]);

  const go = useCallback(
    (i: number, mode: 'bar' | 'top') => {
      setActive(i);
      setBox(null);
      history.replaceState(null, '', `#tab-${i + 1}`);
      if (mode === 'top') {
        window.scrollTo({ top: 0 });
      } else if (barRef.current) {
        const y = barRef.current.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY > y) window.scrollTo({ top: y });
      }
    },
    [],
  );

  const tab = tabs[active];
  const photos = tab.blocks.flatMap((b) => (b.type === 'photos' ? b.photos : []));
  const next = tabs[active + 1];

  return (
    <>
      {tabs.length > 1 && (
        <nav className="tabbar" ref={barRef} aria-label="ページの切り替え">
          <div className="tabbar-in">
            {tabs.map((t, i) => (
              <button
                key={t.name}
                className={i === active ? 'tab on' : 'tab'}
                aria-current={i === active ? 'page' : undefined}
                onClick={() => go(i, 'bar')}
              >
                {t.name}
              </button>
            ))}
          </div>
        </nav>
      )}
      <main className="chapter" key={active}>
        <div className="chapter-head">
          <span className="chapter-no">{active + 1}</span>
          <h2 className="chapter-title">{tab.heading}</h2>
        </div>
        <Story blocks={tab.blocks} photoIndex={photos} onOpen={setBox} title={tab.heading} />
        {next && (
          <div className="next">
            <button className="next-btn" onClick={() => go(active + 1, 'top')}>
              次は「{next.name}」
            </button>
          </div>
        )}
      </main>
      {box !== null && <Lightbox photos={photos} index={box} onChange={setBox} onClose={() => setBox(null)} title={tab.heading} />}
    </>
  );
}
