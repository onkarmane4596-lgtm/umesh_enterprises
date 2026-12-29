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
  isRealWorkAvailable: boolean;
  projects: ProjectItem[];
  images: GalleryImage[];
}

const CATEGORIES: Array<{ id: 'all' | ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'branding', label: 'Corporate Branding' },
  { id: 'signage', label: 'Signage' },
  { id: 'printing', label: 'Printing' },
  { id: 'designing', label: 'Graphic Design' },
  { id: 'laser-cutting', label: 'Routing & Laser Cutting' },
  { id: 'installation', label: 'Installation' }
];

const PAGE_SIZE = 12;

export default function ProjectGallery({
  isRealWorkAvailable,
  projects,
  images
}: ProjectGalleryProps) {
  const [activeCat, setActiveCat] = useState<'all' | ProjectCategory>('all');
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
    if (touchStartX.current === null || lightboxIdx === null) return;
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

  const filteredProjects =
    activeCat === 'all' ? projects : projects.filter((p) => p.category === activeCat);

  return (
    <div className="space-y-12">
      {/* Notice when using concept visuals */}
      {!isRealWorkAvailable && (
        <div className="bg-white border border-[#DCE1E8] p-5 rounded-[2px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#4E5766]">
            <strong className="text-[#101318]">Concept Showcase Active:</strong> Drop real project
            photographs into{' '}
            <code className="font-mono text-xs bg-[#F7F8FA] px-1.5 py-0.5 border border-[#DCE1E8]">
              public/uploads/gallery/
            </code>{' '}
            and rebuild to automatically populate live completed work without editing code.
          </p>
          <a
            href="/request-quote/"
            className="font-mono text-xs uppercase tracking-wider text-[#005AA5] hover:text-[#E31E24] font-semibold shrink-0"
          >
            Request Samples / Quote →
          </a>
        </div>
      )}

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter gallery by service category"
        className="flex flex-wrap gap-2 pb-4 border-b border-[#DCE1E8]"
      >
        {CATEGORIES.map((cat) => {
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCat(cat.id)}
              className={`px-4 py-2.5 font-mono text-xs uppercase tracking-wider rounded-[2px] border transition-colors touch-target ${
                active
                  ? 'bg-[#005AA5] border-[#005AA5] text-white font-semibold'
                  : 'bg-white border-[#DCE1E8] text-[#4E5766] hover:text-[#101318] hover:border-[#101318]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Named Case Studies when present */}
      {isRealWorkAvailable && filteredProjects.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((proj) => (
            <a
              key={proj.id}
              href={proj.hasFullCaseStudy ? `/projects/${proj.slug}/` : '#'}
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
                className={`${spanClass} group bg-white border border-[#DCE1E8] rounded-[2px] overflow-hidden flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open ${img.caption || img.alt} in full-screen lightbox`}
                  className="relative aspect-[16/10] w-full bg-[#121820] overflow-hidden text-left"
                >
                  <img
                    src={img.src}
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
                <figcaption className="px-4 py-3 flex items-center justify-between gap-3 border-t border-[#DCE1E8]">
                  <span className="font-mono text-xs text-[#101318] truncate">
                    {img.caption || img.alt}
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

            <div className="flex-1 flex items-center justify-center overflow-auto">
              <img
                src={activeLightboxImage.src}
                alt={activeLightboxImage.alt}
                className={`transition-transform duration-300 border border-[#26303D] ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'max-h-[72vh] w-auto object-contain cursor-zoom-in'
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
                Enquire About Similar Work →
              </a>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
