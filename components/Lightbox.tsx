'use client';

import { useEffect, useRef } from 'react';
import type { Photo } from '@/content/album';
import { assetPath } from '@/lib/assetPath';

export default function Lightbox({
  photos,
  index,
  onChange,
  onClose,
  title,
}: {
  photos: Photo[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
  title: string;
}) {
  const n = photos.length;
  const prev = () => onChange((index - 1 + n) % n);
  const next = () => onChange((index + 1) % n);
  const startX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChange((index - 1 + n) % n);
      if (e.key === 'ArrowRight') onChange((index + 1) % n);
    };
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', key);
      document.body.style.overflow = '';
    };
  }, [index, n, onChange, onClose]);

  const ph = photos[index];
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="写真の拡大表示"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        startX.current = null;
      }}
    >
      <img src={assetPath(`/${ph.file}`)} alt={ph.caption || `${title} ${index + 1}枚目`} />
      <p className="lightbox-info">
        {ph.caption && <span>{ph.caption}</span>}
        <span>
          {index + 1} / {n}
        </span>
      </p>
      <button className="lb lb-close" onClick={onClose} ref={closeRef} aria-label="閉じる">
        ×
      </button>
      {n > 1 && (
        <>
          <button className="lb lb-prev" onClick={prev} aria-label="前の写真">
            ‹
          </button>
          <button className="lb lb-next" onClick={next} aria-label="次の写真">
            ›
          </button>
        </>
      )}
    </div>
  );
}
