'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './ServicesSection.module.css';

type Photo = { src: string; alt: string };

export default function WorkGallery({ photos }: { photos: Photo[] }) {
  const [first, setFirst] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const count = photos.length;
  if (!count) return null;
  function step(direction: number) {
    setFirst(current => (current + direction + count) % count);
  }
  const visible = Array.from({ length: Math.min(5, count) }, (_, i) => photos[(first + i) % count]);
  return (
    <div className={styles.gallery} role="region" aria-label="Moving photo gallery"
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          step(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}>
      <div className={styles.frame}>
        <div className={styles.mosaic} data-count={visible.length}
          onTouchStart={e => { start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
          onTouchCancel={() => { start.current = null; }}
          onTouchEnd={e => {
            if (!start.current) return;
            const dx = e.changedTouches[0].clientX - start.current.x;
            const dy = e.changedTouches[0].clientY - start.current.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
            start.current = null;
          }}>
          {visible.map(photo => <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />)}
        </div>
        {count > 1 && <>
          <button className={styles.prev} onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft /></button>
          <button className={styles.next} onClick={() => step(1)} aria-label="Next photo"><ChevronRight /></button>
        </>}
      </div>
      {count > 1 && <div className={styles.dots}>
        {count <= 10 ? photos.map((photo, i) => <button key={photo.src} aria-label={`Show photo ${i + 1}`} aria-current={first === i ? 'true' : undefined} onClick={() => setFirst(i)} />) : <span>{first + 1} / {count}</span>}
      </div>}
      <span className="sr-only" aria-live="polite">Photo {first + 1} of {count}: {photos[first].alt}</span>
    </div>
  );
}
