import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxPhoto {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  alt: string;
}

interface GalleryLightboxProps {
  photos: LightboxPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  if (activeIndex === null || !photos[activeIndex]) return null;
  const current = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 bg-deep-ocean-blue/95 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-light-surface rounded-xl overflow-hidden shadow-2xl border border-light-outline-variant"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-deep-ocean-blue/85 text-white hover:bg-light-secondary flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative aspect-[16/10] w-full bg-deep-ocean-blue">
          <ResilientImage
            src={current.image}
            alt={current.alt}
            className="w-full h-full object-cover"
          />
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-ocean-blue/80 text-white hover:bg-light-secondary flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-ocean-blue/80 text-white hover:bg-light-secondary flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-light-surface">
          <div>
            <h3 className="font-headline text-[20px] font-semibold text-light-primary">
              {current.title}
            </h3>
            <p className="mt-1 inline-flex items-center gap-1.5 font-body text-[13px] text-light-on-surface-variant">
              <MapPin className="w-4 h-4 text-light-secondary" aria-hidden="true" />
              <span>{current.location}</span>
              <span aria-hidden="true">·</span>
              <span>{current.category}</span>
            </p>
          </div>
          <span className="font-mono text-[12px] text-light-outline tabular-nums">
            {activeIndex + 1} / {photos.length}
          </span>
        </div>
      </div>
    </div>
  );
}
