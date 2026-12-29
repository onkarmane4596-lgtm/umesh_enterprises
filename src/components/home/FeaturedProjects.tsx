import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import type { GalleryImage, ProjectCategory, ProjectItem } from '@/types/project';

interface FeaturedProjectsProps {
  isRealWorkAvailable: boolean;
  projects: ProjectItem[];
  images: GalleryImage[];
}

const FILTER_TABS: Array<{ id: 'all' | ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'branding', label: 'Branding' },
  { id: 'signage', label: 'Signage' },
  { id: 'printing', label: 'Printing' },
  { id: 'designing', label: 'Graphic Design' },
  { id: 'laser-cutting', label: 'Laser Cutting' },
  { id: 'installation', label: 'Installation' }
];

export default function FeaturedProjects({
  isRealWorkAvailable,
  projects,
  images
}: FeaturedProjectsProps) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const visibleImages =
    filter === 'all' ? images : images.filter((img) => img.category === filter);

  return (
    <section
      aria-label="Work & Production Showcase"
      className="bg-white text-[#101318] py-20 md:py-28 border-b border-[#DCE1E8]"
    >
      <div className="ue-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE1E8]">
          <div>
            <p className="type-label text-[#E31E24] mb-3">
              {isRealWorkAvailable
                ? 'Selected Completed Work'
                : 'Production Showcase · Concept Visuals'}
            </p>
            <h2 className="type-section-heading text-[#101318]">
              {isRealWorkAvailable ? 'Craft in the Real World.' : 'Built for Physical Impact.'}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {!isRealWorkAvailable && (
              <p className="text-xs font-mono text-[#4E5766] max-w-sm bg-[#F7F8FA] border border-[#DCE1E8] px-3.5 py-2.5 rounded-[2px]">
                Showing studio concept visuals. Real client photography uploaded to{' '}
                <code>public/uploads/gallery/</code> automatically populates this portfolio.
              </p>
            )}
            <a
              href="/projects/"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#090D13] hover:bg-[#005AA5] text-white font-mono text-xs uppercase tracking-[0.12em] font-semibold rounded-[2px] transition-colors shrink-0 touch-target"
            >
              Open Full Gallery
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto py-6 scrollbar-none"
          role="tablist"
          aria-label="Filter showcase by category"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wider rounded-[2px] border whitespace-nowrap transition-colors touch-target ${
                  active
                    ? 'bg-[#005AA5] border-[#005AA5] text-white font-semibold'
                    : 'bg-[#F7F8FA] border-[#DCE1E8] text-[#4E5766] hover:text-[#101318] hover:border-[#101318]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Featured Project Case Studies when real projects exist */}
        {isRealWorkAvailable && projects.length > 0 && filter === 'all' && (
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {projects.slice(0, 2).map((proj) => (
              <a
                key={proj.id}
                href={proj.hasFullCaseStudy ? `/projects/${proj.slug}/` : '/projects/'}
                className="group block bg-[#F7F8FA] border border-[#DCE1E8] hover:border-[#005AA5] rounded-[2px] overflow-hidden transition-colors"
              >
                <div className="relative aspect-[16/10] bg-[#121820] overflow-hidden">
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
                    </span>
                    <h3 className="font-display text-2xl font-bold uppercase text-[#101318] mt-1">
                      {proj.title}
                    </h3>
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

        {/* Asymmetric Editorial Image Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {visibleImages.slice(0, 6).map((img, idx) => {
            const spanClass =
              idx === 0 || idx === 3
                ? 'lg:col-span-7'
                : idx === 1 || idx === 2
                  ? 'lg:col-span-5'
                  : 'lg:col-span-6';
            return (
              <figure
                key={img.id}
                className={`${spanClass} group relative bg-[#121820] border border-[#DCE1E8] rounded-[2px] overflow-hidden`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="bg-white border-t border-[#DCE1E8] px-4 py-3 flex items-center justify-between gap-3">
                  <figcaption className="text-xs font-mono text-[#101318] truncate">
                    {img.caption || img.alt}
                  </figcaption>
                  <button
                    type="button"
                    onClick={() => setLightboxImage(img)}
                    aria-label={`Inspect ${img.caption || 'image'} full screen`}
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#DCE1E8] hover:border-[#005AA5] text-[#101318] rounded-[2px] shrink-0"
                  >
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Simple Native Dialog Lightbox */}
      {lightboxImage && (
        <dialog
          open
          aria-label="Image inspection dialog"
          className="fixed inset-0 z-50 w-full h-full max-w-none max-h-none bg-[#090D13]/95 text-white p-4 sm:p-8 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#26303D] pb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#BEC7D1]">
              {lightboxImage.caption || lightboxImage.alt}
            </span>
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#26303D] text-white hover:bg-[#121820] rounded-[2px]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center py-6 overflow-hidden">
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[75vh] w-auto object-contain border border-[#26303D]"
            />
          </div>
          <div className="flex items-center justify-between border-t border-[#26303D] pt-4">
            <span className="font-mono text-xs text-[#8692A2]">
              {lightboxImage.isConceptVisual ? 'Concept Visual' : 'Completed Work'}
            </span>
            <a
              href="/request-quote/"
              className="px-4 py-2 bg-[#E31E24] text-white font-mono text-xs uppercase tracking-wider rounded-[2px]"
            >
              Discuss Similar Project →
            </a>
          </div>
        </dialog>
      )}
    </section>
  );
}
