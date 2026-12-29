import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import type { GalleryImage, ProjectCategory, ProjectItem } from '@/types/project';
import { buildProjectWhatsAppLink } from '@/lib/utils/whatsapp';

interface ProjectGalleryProps {
  projects: ProjectItem[];
  images: GalleryImage[];
}

const CATEGORIES: Array<{ id: 'all' | ProjectCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'branding', label: 'Branding' },
  { id: 'signage', label: 'Signage' },
  { id: 'printing', label: 'Printing' },
  { id: 'designing', label: 'Design' },
  { id: 'laser-cutting', label: 'Laser & CNC' },
  { id: 'installation', label: 'Installation' }
];

const PAGE_SIZE = 12;

export default function ProjectGallery({
  projects,
  images
}: ProjectGalleryProps) {
  const [activeCat, setActiveCat] = useState<'all' | ProjectCategory>('all');
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('category');
    const matching = images.find(image => image.category === requested);
    if (matching) setActiveCat(matching.category);
  }, [images]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredImages =
    activeCat === 'all' ? images : images.filter((img) => img.category === activeCat);
  const displayedImages = filteredImages.slice(0, visibleCount);
  const activeLightboxImage =
    lightboxIdx !== null ? filteredImages[lightboxIdx] ?? null : null;

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
    setLightboxIdx(null);
  }, [activeCat]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxIdx !== null && !dialog.open) {
      dialog.showModal();
      setZoomed(false);
    } else if (lightboxIdx === null && dialog.open) {
      dialog.close();
    }
  }, [lightboxIdx]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredImages.length
        );
        setZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filteredImages.length) % filteredImages.length
        );
        setZoomed(false);
      } else if (e.key === 'Escape') {
        setLightboxIdx(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, filteredImages.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomed || touchStartX.current === null || lightboxIdx === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 44) return;
    if (delta < 0) {
      setLightboxIdx((lightboxIdx + 1) % filteredImages.length);
    } else {
      setLightboxIdx((lightboxIdx - 1 + filteredImages.length) % filteredImages.length);
    }
    setZoomed(false);
  };

  const filteredProjects = projects.filter(p => p.hasFullCaseStudy && (activeCat === 'all' || p.category === activeCat));

  return (
    <div className="work-grid">
      <div role="group" aria-label="Filter gallery by service" className="work-filter">
        {CATEGORIES.filter(c=>c.id === 'all' || images.some(img=>img.category===c.id)).map(cat =>
          <button type="button" key={cat.id} aria-pressed={activeCat===cat.id}
            onClick={()=>setActiveCat(cat.id)}>{cat.label}</button>
        )}
        <span aria-live="polite">{filteredImages.length} {filteredImages.length===1?'image':'images'}</span>
      </div>
      {filteredProjects.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((proj) => (
            <a
              key={proj.id}
              href={`/projects/${proj.slug}/`}
              className="group bg-white border border-[#DCE1E8] hover:border-[#005AA5] rounded-[2px] overflow-hidden transition-colors block"
            >
              <div className="aspect-[16/10] bg-[#121820] overflow-hidden">
                <img
                  src={proj.coverImage.src}
                  alt={proj.coverImage.alt}
                  width={proj.coverImage.width}
                  height={proj.coverImage.height}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#E31E24]">
                    {proj.categoryLabel}
                    {proj.location ? ` · ${proj.location}` : ''}
                    {proj.year ? ` · ${proj.year}` : ''}
                  </span>
                  <h2 className="font-display text-2xl font-bold uppercase text-[#101318] mt-1">
                    {proj.title}
                  </h2>
                  {proj.shortDescription && (
                    <p className="text-sm text-[#4E5766] mt-1.5">{proj.shortDescription}</p>
                  )}
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#005AA5] shrink-0" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      )}

      {/* Editorial Asymmetric Photo Grid */}
      {displayedImages.length === 0 ? (
        <div className="bg-white border border-[#DCE1E8] p-12 text-center rounded-[2px]">
          <p className="font-display text-2xl uppercase text-[#101318]">
            No photographs added in this category yet.
          </p>
          <p className="text-sm text-[#4E5766] mt-2">
            Select another category or contact us for custom production samples.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {displayedImages.map((img, idx) => {
            const mod = idx % 4;
            const spanClass =
              mod === 0 || mod === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <figure
                key={img.id}
                className={`${spanClass} work-image group`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open ${img.isConceptVisual ? CATEGORIES.find(c=>c.id===img.category)?.label + ' concept' : img.caption || img.alt} in full-screen lightbox`}
                  className="relative w-full bg-[#121820] overflow-hidden text-left"
                >
                  <img
                    src={img.thumbSrc || img.src}
                    srcSet={img.thumbSrc && img.width>480 ? img.thumbSrc + " 480w, " + img.src + " " + img.width + "w" : undefined}
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-[#090D13]/85 text-white border border-[#26303D] rounded-[2px] opacity-90 group-hover:opacity-100">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="flex items-center justify-between gap-3 py-3">
                  <span className="font-bold text-base truncate">
                    {img.isConceptVisual ? CATEGORIES.find(c=>c.id===img.category)?.label + ' concept' : img.caption || img.alt}
                  </span>
                  <a
                    href={buildProjectWhatsAppLink(img.caption || img.category)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] uppercase tracking-wider text-[#005AA5] hover:text-[#E31E24] shrink-0"
                  >
                    Enquire →
                  </a>
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}

      {/* Progressive Load More */}
      {visibleCount < filteredImages.length && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="px-6 py-3.5 bg-[#090D13] hover:bg-[#005AA5] text-white font-mono text-xs uppercase tracking-[0.12em] font-semibold rounded-[2px] transition-colors touch-target"
          >
            Load More ({filteredImages.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Native Top-Layer Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        aria-label="Gallery full-screen viewer"
        onClose={() => setLightboxIdx(null)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        data-lenis-prevent
        className="fixed inset-0 m-0 w-full h-full max-w-none max-h-none bg-[#090D13]/95 text-white p-4 sm:p-6"
      >
        {activeLightboxImage && (
          <div className="h-full flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-4 border-b border-[#26303D] pb-3">
              <div className="font-mono text-xs text-[#BEC7D1] truncate">
                <span className="text-[#E31E24] mr-2">
                  {(lightboxIdx ?? 0) + 1} / {filteredImages.length}
                </span>
                {activeLightboxImage.caption || activeLightboxImage.alt}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#26303D] hover:bg-[#121820] rounded-[2px]"
                >
                  {zoomed ? (
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#26303D] hover:bg-[#121820] rounded-[2px]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 flex overflow-auto">
              <img
                src={activeLightboxImage.src}
                alt={activeLightboxImage.alt}
                className={`m-auto shrink-0 border border-[#26303D] ${
                  zoomed ? 'w-[150%] max-w-none cursor-zoom-out' : 'max-h-full w-auto object-contain cursor-zoom-in'
                }`}
                onClick={() => setZoomed((z) => !z)}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#26303D] pt-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx(
                      ((lightboxIdx ?? 0) - 1 + filteredImages.length) % filteredImages.length
                    );
                    setZoomed(false);
                  }}
                  aria-label="Previous image"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#26303D] hover:bg-[#121820] font-mono text-xs uppercase rounded-[2px] touch-target"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx(((lightboxIdx ?? 0) + 1) % filteredImages.length);
                    setZoomed(false);
                  }}
                  aria-label="Next image"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#26303D] hover:bg-[#121820] font-mono text-xs uppercase rounded-[2px] touch-target"
                >
                  Next
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <a
                href={buildProjectWhatsAppLink(
                  activeLightboxImage.caption || activeLightboxImage.category
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#E31E24] hover:bg-[#B81419] text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-[2px] touch-target"
              >
                Discuss this idea →
              </a>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
