import type { Block, Photo } from '@/content/album';
import { assetPath } from '@/lib/assetPath';

const thumb = (f: string) => assetPath(`/thumbs/${f.replace(/\.[^.]+$/, '.webp')}`);

export default function Story({
  blocks,
  photoIndex,
  onOpen,
  title,
}: {
  blocks: Block[];
  photoIndex: Photo[];
  onOpen: (i: number) => void;
  title: string;
}) {
  return (
    <div className="story">
      {blocks.map((b, k) =>
        b.type === 'text' ? (
          <p key={k} className="story-text">
            {b.text}
          </p>
        ) : (
          <div key={k} className={`story-photos n${Math.min(b.photos.length, 3)}`}>
            {b.photos.map((ph) => {
              const i = photoIndex.findIndex((x) => x.file === ph.file);
              return (
                <figure key={ph.file}>
                  <button className="photo" onClick={() => onOpen(i)} aria-label={`${ph.caption || `${title} ${i + 1}枚目`}を大きく見る`}>
                    <img src={thumb(ph.file)} alt={ph.caption || `${title} ${i + 1}枚目`} loading="lazy" />
                  </button>
                  {ph.caption && <figcaption>{ph.caption}</figcaption>}
                </figure>
              );
            })}
          </div>
        ),
      )}
    </div>
  );
}
