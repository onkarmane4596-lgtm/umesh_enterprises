import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { MEGA_MENU_SERVICES, PRIMARY_CTA, PRIMARY_NAV } from '@/config/navigation';

interface DesktopNavigationProps {
  currentPath: string;
  isDarkHeader: boolean;
}

export default function DesktopNavigation({
  currentPath,
  isDarkHeader
}: DesktopNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePreviewIndex, setActivePreviewIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const menuId = useId();

  const activeService = MEGA_MENU_SERVICES[activePreviewIndex] ?? MEGA_MENU_SERVICES[0]!;

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    setMenuOpen(true);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setMenuOpen(false);
    }, 150);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      clearCloseTimer();
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath.startsWith(href);
  };

  const linkBaseClass = isDarkHeader
    ? 'text-[#E2E8F0] hover:text-white'
    : 'text-[#1E2430] hover:text-[#005AA5]';

  return (
    <div ref={wrapperRef} className="hidden lg:flex items-center gap-7">
      <nav aria-label="Primary Navigation">
        <ul className="flex items-center gap-6">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.href);

            if (item.hasMegaMenu) {
              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={openMenu}
                  onMouseLeave={scheduleClose}
                >
                  <div className="flex items-center gap-1">
                    <a
                      href={item.href}
                      className={`text-sm font-medium tracking-wide transition-colors py-2 ${linkBaseClass} ${
                        active ? 'font-semibold underline decoration-[#E31E24] decoration-2 underline-offset-8' : ''
                      }`}
                    >
                      {item.label}
                    </a>
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={menuOpen}
                      aria-controls={menuId}
                      aria-label="Toggle Services Menu"
                      onClick={() => setMenuOpen((prev) => !prev)}
                      className={`p-1.5 rounded-[2px] transition-colors ${linkBaseClass}`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          menuOpen ? 'rotate-180 text-[#E31E24]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {menuOpen && (
                    <div
                      id={menuId}
                      onMouseEnter={openMenu}
                      onMouseLeave={scheduleClose}
                      className="fixed left-1/2 -translate-x-1/2 top-[76px] w-[min(1080px,calc(100vw-3rem))] bg-white text-[#101318] border border-[#DCE1E8] shadow-2xl z-50"
                    >
                      <div className="grid grid-cols-12">
                        <div className="col-span-7 p-6 border-r border-[#DCE1E8]">
                          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#DCE1E8]">
                            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E5766]">
                              Six Core Capabilities
                            </span>
                            <a
                              href="/services/"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#005AA5] hover:text-[#E31E24] transition-colors"
                            >
                              View All Services <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                          <ul className="grid grid-cols-2 gap-2">
                            {MEGA_MENU_SERVICES.map((srv, idx) => {
                              const focused = idx === activePreviewIndex;
                              return (
                                <li key={srv.slug}>
                                  <a
                                    href={srv.href}
                                    onMouseEnter={() => setActivePreviewIndex(idx)}
                                    onFocus={() => setActivePreviewIndex(idx)}
                                    className={`group block p-3 rounded-[2px] border transition-colors ${
                                      focused
                                        ? 'bg-[#F7F8FA] border-[#005AA5]'
                                        : 'border-transparent hover:bg-[#F7F8FA]'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="font-mono text-[11px] text-[#E31E24] font-semibold">
                                        {srv.index}
                                      </span>
                                      <ArrowUpRight
                                        className="w-3.5 h-3.5 text-[#4E5766] opacity-0 group-hover:opacity-100 transition-opacity"
                                        aria-hidden="true"
                                      />
                                    </div>
                                    <div className="font-display text-lg font-bold tracking-tight text-[#101318]">
                                      {srv.label}
                                    </div>
                                    <p className="text-xs text-[#4E5766] line-clamp-2 mt-0.5 leading-relaxed">
                                      {srv.summary}
                                    </p>
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        <div className="col-span-5 bg-[#090D13] text-white p-6 flex flex-col justify-between">
                          <div>
                            <div className="relative aspect-[16/10] overflow-hidden bg-[#121820] border border-[#26303D] mb-4">
                              <img
                                src={activeService.previewImage}
                                alt={`${activeService.label} capability preview`}
                                width={640}
                                height={400}
                                loading="lazy"
                                fetchPriority="low"
                                className="w-full h-full object-cover transition-transform duration-500"
                              />
                              <span className="absolute top-2.5 left-2.5 bg-[#090D13]/85 text-[#F8FAFC] font-mono text-[10px] tracking-[0.12em] uppercase px-2 py-1 border border-[#26303D]">
                                Concept Visual · {activeService.index}
                              </span>
                            </div>
                            <h3 className="font-display text-2xl font-bold uppercase tracking-tight">
                              {activeService.label}
                            </h3>
                            <p className="text-sm text-[#A6B2C2] mt-1.5 leading-relaxed">
                              {activeService.summary}
                            </p>
                          </div>

                          <div className="pt-4 mt-4 border-t border-[#26303D] flex items-center justify-between">
                            <a
                              href={activeService.href}
                              className="text-xs font-mono uppercase tracking-wider text-white hover:text-[#E31E24] transition-colors"
                            >
                              Explore Service →
                            </a>
                            <a
                              href={`/request-quote/?service=${activeService.slug}`}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#E31E24] hover:bg-[#B81419] text-white text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors"
                            >
                              Quote This
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            }

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`text-sm font-medium tracking-wide transition-colors py-2 ${linkBaseClass} ${
                    active ? 'font-semibold underline decoration-[#E31E24] decoration-2 underline-offset-8' : ''
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={`h-5 w-px ${isDarkHeader ? 'bg-white/20' : 'bg-[#DCE1E8]'}`} aria-hidden="true" />

      <a
        href={PRIMARY_CTA.href}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E31E24] hover:bg-[#B81419] text-white text-xs font-mono font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors touch-target"
      >
        {PRIMARY_CTA.label}
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
}
