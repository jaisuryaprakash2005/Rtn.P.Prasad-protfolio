import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './ui/motion';

type Video = { id: string; title: string };
type Photo = { src: string; alt: string };

type OverlayApi = {
  openVideo: (v: Video) => void;
  openGallery: (photos: Photo[], index: number) => void;
};

const Ctx = createContext<OverlayApi | null>(null);

export function useOverlays() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useOverlays must be used inside OverlayProvider');
  return c;
}

/** Video modal (YouTube, privacy-enhanced) and photo lightbox. Esc closes, focus returns to the opener. */
export function OverlayProvider({ children }: { children: ReactNode }) {
  const [video, setVideo] = useState<Video | null>(null);
  const [gallery, setGallery] = useState<{ photos: Photo[]; index: number } | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const openVideo = useCallback((v: Video) => {
    opener.current = document.activeElement as HTMLElement;
    setVideo(v);
  }, []);
  const openGallery = useCallback((photos: Photo[], index: number) => {
    opener.current = document.activeElement as HTMLElement;
    setGallery({ photos, index });
  }, []);
  const close = useCallback(() => {
    setVideo(null);
    setGallery(null);
    requestAnimationFrame(() => opener.current?.focus?.());
  }, []);

  return (
    <Ctx.Provider value={{ openVideo, openGallery }}>
      {children}
      <AnimatePresence>
        {video && <VideoModal key="video" video={video} onClose={close} />}
        {gallery && (
          <Lightbox
            key="lightbox"
            photos={gallery.photos}
            index={gallery.index}
            onIndex={(i) => setGallery((g) => (g ? { ...g, index: i } : g))}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

function Shell({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  useScrollLock(true);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#15110f]/92 p-4 backdrop-blur-md sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        data-cursor="close"
        className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-[#f7f2ef] transition hover:border-accent hover:bg-accent/15 sm:right-8 sm:top-8"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
      {children}
    </motion.div>
  );
}

function VideoModal({ video, onClose }: { video: Video; onClose: () => void }) {
  return (
    <Shell label={video.title} onClose={onClose}>
      <motion.div
        className="w-full max-w-5xl"
        initial={{ scale: 0.92, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-[0_40px_120px_rgba(29,26,29,0.2)] ring-1 ring-white/15">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-serif text-xl text-[#f7f2ef] sm:text-2xl">{video.title}</p>
          <a
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent hover:underline"
          >
            Watch on YouTube ↗
          </a>
        </div>
      </motion.div>
    </Shell>
  );
}

function Lightbox({ photos, index, onIndex, onClose }: { photos: Photo[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const p = photos[index];
  const go = useCallback((d: number) => onIndex((index + d + photos.length) % photos.length), [index, onIndex, photos.length]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  return (
    <Shell label="Photo viewer" onClose={onClose}>
      <div className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.img
            key={p.src}
            src={p.src}
            alt={p.alt}
            referrerPolicy="no-referrer"
            className="max-h-[78vh] w-auto max-w-full object-contain shadow-[0_40px_120px_rgba(29,26,29,0.2)]"
            initial={{ opacity: 0, scale: 0.97, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
          />
        </AnimatePresence>
        <p className="mt-4 text-center text-sm text-white/75">
          {p.alt} <span className="text-white/45">· {index + 1} / {photos.length}</span>
        </p>
        {photos.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-[#f7f2ef] hover:bg-accent/15 sm:-left-4">
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-[#f7f2ef] hover:bg-accent/15 sm:-right-4">
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </>
        )}
      </div>
    </Shell>
  );
}
