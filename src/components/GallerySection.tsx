import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/portfolioData';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'My Personal Moments',
  'Daffodil International University',
  'Friends & Group Memories',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredPhotos =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activePhoto: GalleryPhoto | null =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  return (
    <section id="gallery" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D40] mb-2">
              Captured Memories
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0F294A] tracking-tight">
              Photo Gallery
            </h2>
            <div className="mt-3 w-16 h-0.5 bg-[#B68D40]" />
          </div>

          <div
            role="tablist"
            aria-label="Photo gallery categories"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? GALLERY_PHOTOS.length
                  : GALLERY_PHOTOS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0F294A] ${
                    isActive
                      ? 'bg-[#0F294A] text-white'
                      : 'text-slate-600 hover:text-[#0F294A] hover:bg-slate-50'
                  }`}
                >
                  {category === 'All' ? `All Photos (${count})` : `${category} (${count})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Grid Preserving Each Image's Original Proportions */}
        <div
          className={
            filteredPhotos.length === 2
              ? 'grid grid-cols-1 md:grid-cols-2 gap-6 items-start'
              : 'columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6'
          }
        >
          {filteredPhotos.map((photo, index) => (
            <figure
              key={photo.id}
              className="break-inside-avoid bg-white border border-slate-200 rounded-lg overflow-hidden group transition-colors hover:border-[#B68D40]/70"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Enlarge photograph: ${photo.caption}`}
                className="relative block w-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B68D40]"
              >
                <div
                  className="w-full overflow-hidden bg-slate-100"
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#0F294A]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>

              <figcaption className="p-4 space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B68D40]">
                  {photo.category}
                </p>
                <p className="text-sm text-slate-700 leading-snug">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 bg-[#091B33]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-5xl bg-white rounded-lg overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 bg-white">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B68D40] truncate">
                  {activePhoto.category}
                </p>
                <p className="text-sm font-medium text-[#0F294A] truncate">
                  {activePhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close photo preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-600 hover:text-[#0F294A] hover:bg-slate-100 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#0F294A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Display Preserving Original Aspect Ratio */}
            <div className="relative bg-slate-950 flex items-center justify-center max-h-[75vh] p-2 sm:p-4">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xs"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#0F294A] shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-[#B68D40]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#0F294A] shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-[#B68D40]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Footer Counter */}
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 tabular-nums">
              <span>Click outside or press Esc to close</span>
              <span>
                {(selectedIndex ?? 0) + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
