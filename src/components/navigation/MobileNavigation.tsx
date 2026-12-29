import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, MessageCircle, Phone, X, ArrowUpRight } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { BUSINESS } from '@/config/business';
import { MEGA_MENU_SERVICES, PRIMARY_CTA, PRIMARY_NAV } from '@/config/navigation';
import { buildGeneralWhatsAppLink } from '@/lib/utils/whatsapp';

interface MobileNavigationProps {
  currentPath: string;
  isDarkHeader: boolean;
}

export default function MobileNavigation({
  currentPath,
  isDarkHeader
}: MobileNavigationProps) {
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  const openDrawer = async () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    if (!dialog.open) {
      dialog.showModal();
    }
    setIsOpen(true);

    // Jump to closed position (left=0) on browsers lacking scroll-initial-target, then slide sheet in
    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
    scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
  };

  const closeDrawer = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          dialog.close();
          setIsOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setIsOpen(true);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.99] }
    );

    observer.observe(sheet);

    const handleScrollFallback = () => {
      if (CSS.supports('animation-timeline: scroll()')) return;
      const maxScroll = Math.max(scroller.scrollWidth - scroller.clientWidth, 1);
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));
      dialog.style.setProperty('--drawer-backdrop', ratio.toFixed(3));
    };

    scroller.addEventListener('scroll', handleScrollFallback, { passive: true });

    const handleCancel = (e: Event) => {
      if (e.cancelable) {
        e.preventDefault();
        closeDrawer();
      }
    };

    dialog.addEventListener('cancel', handleCancel);

    return () => {
      observer.disconnect();
      scroller.removeEventListener('scroll', handleScrollFallback);
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath.startsWith(href);
  };

  return (
    <div className="lg:hidden flex items-center gap-2">
      <a
        href={PRIMARY_CTA.href}
        className="inline-flex items-center px-2 min-[360px]:px-3.5 py-2 bg-[#E31E24] text-white font-mono text-[11px] uppercase tracking-wider font-semibold rounded-[2px] touch-target"
      >
        <span className="hidden min-[360px]:inline">Get a&nbsp;</span>quote
      </a>

      <button
        ref={openBtnRef}
        type="button"
        onClick={openDrawer}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="ue-mobile-drawer"
        className={`inline-flex items-center justify-center w-11 h-11 rounded-[2px] border transition-colors ${
          isDarkHeader
            ? 'border-white/25 text-white hover:bg-white/10'
            : 'border-[#DCE1E8] text-[#101318] hover:bg-[#F7F8FA]'
        }`}
      >
        <Menu className="w-5 h-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id="ue-mobile-drawer"
        aria-label="Mobile navigation"
        className="ue-drawer"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="ue-drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label="Mobile Navigation"
            className="ue-drawer-sheet bg-[#090D13] text-[#F8FAFC] border-l border-[#26303D]"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#26303D]">
              <a
                href="/"
                className="inline-flex bg-white px-2 py-1 rounded-[2px]"
                onClick={closeDrawer}
              >
                <img
                  src={BRAND.logo.primarySrc}
                  alt={BRAND.logo.alt}
                  width={126}
                  height={51}
                  className="h-[40px] w-auto object-contain"
                />
              </a>

              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[2px] border border-[#26303D] text-white hover:bg-[#121820]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Links */}
            <div className="px-5 py-6 overflow-y-auto space-y-1">
              <ul className="space-y-1">
                {PRIMARY_NAV.map((item) => {
                  if (item.hasMegaMenu) {
                    return (
                      <li key={item.href} className="border-b border-[#26303D]/70 pb-2">
                        <div className="flex items-center justify-between">
                          <a
                            href={item.href}
                            onClick={closeDrawer}
                            className={`font-display text-3xl font-bold uppercase tracking-tight py-2.5 flex-1 ${
                              isActive(item.href) ? 'text-[#E31E24]' : 'text-white'
                            }`}
                          >
                            {item.label}
                          </a>
                          <button
                            type="button"
                            aria-expanded={servicesExpanded}
                            aria-label="Expand service categories"
                            onClick={() => setServicesExpanded((prev) => !prev)}
                            className="w-11 h-11 inline-flex items-center justify-center text-[#A6B2C2] hover:text-white"
                          >
                            <ChevronDown
                              className={`w-5 h-5 transition-transform duration-200 ${
                                servicesExpanded ? 'rotate-180 text-[#E31E24]' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        {servicesExpanded && (
                          <ul className="pl-3 pb-2 space-y-1.5 border-l border-[#005AA5]">
                            {MEGA_MENU_SERVICES.map((srv) => (
                              <li key={srv.slug}>
                                <a
                                  href={srv.href}
                                  onClick={closeDrawer}
                                  className="flex items-center justify-between py-2 text-sm text-[#A6B2C2] hover:text-white"
                                >
                                  <span>
                                    <span className="font-mono text-xs text-[#E31E24] mr-2">
                                      {srv.index}
                                    </span>
                                    {srv.label}
                                  </span>
                                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.href} className="border-b border-[#26303D]/70">
                      <a
                        href={item.href}
                        onClick={closeDrawer}
                        className={`block font-display text-3xl font-bold uppercase tracking-tight py-2.5 ${
                          isActive(item.href) ? 'text-[#E31E24]' : 'text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Bottom Actions */}
            <div className="p-5 border-t border-[#26303D] bg-[#121820] space-y-3">
              <a
                href={PRIMARY_CTA.href}
                onClick={closeDrawer}
                className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#E31E24] hover:bg-[#B81419] text-white font-mono text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] touch-target"
              >
                {PRIMARY_CTA.label}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center justify-center gap-2 py-3 border border-[#26303D] bg-[#090D13] text-white text-xs font-medium rounded-[2px] touch-target"
                >
                  <Phone className="w-4 h-4 text-[#005AA5]" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={buildGeneralWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 border border-[#26303D] bg-[#090D13] text-white text-xs font-medium rounded-[2px] touch-target"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>

              <p className="text-[11px] font-mono text-[#A6B2C2] leading-relaxed pt-1">
                {BUSINESS.address.shortFormatted}
              </p>
            </div>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
