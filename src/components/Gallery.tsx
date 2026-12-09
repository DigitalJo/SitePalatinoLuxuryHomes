import { useCallback, useEffect, useRef, useState } from 'react';

export interface GalleryImage {
  thumb: string;
  thumbSrcset: string;
  full: string;
  width: number;
  height: number;
  alt: string;
}

interface Props {
  images: GalleryImage[];
  labels: { close: string; prev: string; next: string; viewAll: string };
  initialCount?: number;
}

/** Editorial mosaic pattern: repeats every 6 images */
const pattern = [
  'md:col-span-7 md:row-span-2',
  'md:col-span-5',
  'md:col-span-5',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
];

export default function Gallery({ images, labels, initialCount = 9 }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const touchX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const visible = showAll ? images : images.slice(0, initialCount);

  const go = useCallback(
    (dir: 1 | -1) => {
      setLoaded(false);
      setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length));
    },
    [images.length],
  );

  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    const lenis = (window as any).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      lenis?.start();
    };
  }, [open, go, close]);

  // Preload neighbours
  useEffect(() => {
    if (open === null) return;
    [1, -1].forEach((d) => {
      const img = new Image();
      img.src = images[(open + d + images.length) % images.length].full;
    });
  }, [open, images]);

  return (
    <>
      <div className="grid auto-rows-[46vw] grid-cols-2 gap-3 sm:auto-rows-[38vw] md:auto-rows-[20vw] md:grid-cols-12 md:gap-4 xl:auto-rows-[17rem]">
        {visible.map((img, i) => (
          <button
            key={img.full}
            type="button"
            onClick={(e) => {
              lastFocus.current = e.currentTarget;
              setLoaded(false);
              setOpen(i);
            }}
            className={`group relative overflow-hidden bg-stone-200 ${pattern[i % pattern.length]} ${i % 3 === 0 ? 'col-span-2' : 'col-span-1'}`}
            aria-label={`${img.alt} (${i + 1}/${images.length})`}
          >
            <img
              src={img.thumb}
              srcSet={img.thumbSrcset}
              sizes="(min-width: 768px) 50vw, 100vw"
              alt=""
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
            <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/15" />
          </button>
        ))}
      </div>

      {!showAll && images.length > initialCount && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setShowAll(true)} className="btn btn-ghost">
            {labels.viewAll} <span className="opacity-60">({images.length})</span>
          </button>
        </div>
      )}

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[open].alt}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 backdrop-blur-sm"
          style={{ animation: 'lbIn .5s cubic-bezier(0.16,1,0.3,1)' }}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <style>{`@keyframes lbIn{from{opacity:0}to{opacity:1}}@keyframes lbImg{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}`}</style>
          <img
            key={images[open].full}
            src={images[open].full}
            alt={images[open].alt}
            onLoad={() => setLoaded(true)}
            className="max-h-[86vh] max-w-[92vw] object-contain shadow-2xl"
            style={{ animation: loaded ? 'lbImg .7s cubic-bezier(0.16,1,0.3,1)' : undefined, opacity: loaded ? 1 : 0 }}
          />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 text-stone-100 sm:p-8">
            <span className="text-xs font-semibold tracking-[0.25em]">
              {String(open + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <button ref={closeBtn} type="button" onClick={close} aria-label={labels.close} className="grid h-12 w-12 place-items-center rounded-full border border-stone-100/25 transition hover:border-stone-100">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.2" /></svg>
            </button>
          </div>
          <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className="absolute left-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-stone-100/25 text-stone-100 transition hover:border-stone-100 sm:grid sm:left-8">
            ←
          </button>
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className="absolute right-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-stone-100/25 text-stone-100 transition hover:border-stone-100 sm:grid sm:right-8">
            →
          </button>
        </div>
      )}
    </>
  );
}
