import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/sociomad';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));

    const syncScroll = () => {
      setScrolled(window.scrollY > 24);

      if (window.scrollY < 220) {
        setActiveHref('');
        return;
      }

      const triggerY = window.innerHeight * 0.36;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', syncScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', syncScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const activeLabel = NAV_LINKS.find((l) => l.href === activeHref)?.label ?? null;

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-3.5">
      {/* Mobile Scrim */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 -z-10 bg-[#070707]/75 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Balanced Floating Capsule */}
      <div className="w-full max-w-lg md:w-auto md:max-w-none">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between gap-3 rounded-full border px-3.5 py-2.5 backdrop-blur-xl transition-all duration-300 md:justify-center md:gap-6 md:px-4 md:py-2.5 ${
            scrolled
              ? 'border-[#F5ECE2]/18 bg-[#0A0A0A]/90 shadow-[0_12px_36px_-14px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(240,111,54,0.3)]'
              : 'border-[#F5ECE2]/12 bg-[#0A0A0A]/68 shadow-[inset_0_1px_0_rgba(245,236,226,0.08)]'
          }`}
        >
          {/* Brand Lockup */}
          <a
            href="#top"
            data-cursor="HOME"
            onClick={() => setActiveHref('')}
            className="flex shrink-0 items-center gap-2.5 rounded-full py-0.5 pl-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F06F36]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#F06F36]/35 bg-[#F06F36]/12 p-1">
              <img
                src={BRAND.assets.mark}
                alt="SOCIOMAD logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-sm font-extrabold tracking-[0.14em] text-[#F5ECE2] sm:text-[15px]">
              SOCIO<span className="text-[#F06F36]">MAD</span>
            </span>
          </a>

          {/* Mobile Live Active Section Toggle Indicator */}
          <div className="flex min-w-0 flex-1 justify-center md:hidden">
            <AnimatePresence mode="wait">
              {activeLabel && (
                <motion.span
                  key={activeLabel}
                  initial={{ opacity: 0, y: 6, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.92 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F06F36]/45 bg-[#F06F36]/14 px-3 py-1 text-[11px] font-bold tracking-wide text-[#F5ECE2]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
                  {activeLabel}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Divider */}
          <span aria-hidden="true" className="hidden h-5 w-px bg-[#F5ECE2]/14 md:block" />

          {/* Desktop Nav Links with Sliding Orange Toggle Pill */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    data-cursor="GO"
                    className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F06F36] ${
                      isActive
                        ? 'font-bold text-[#070707]'
                        : 'font-medium text-[#F5ECE2]/72 hover:text-[#F5ECE2]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#F06F36] shadow-[0_0_20px_-4px_rgba(240,111,54,0.8)]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              data-cursor="BOOK"
              className="hidden items-center gap-1.5 rounded-full bg-[#F06F36] px-4 py-2 text-[13px] font-bold text-[#070707] transition-all duration-200 hover:bg-[#F5ECE2] hover:shadow-[0_0_18px_-4px_rgba(240,111,54,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5ECE2] md:inline-flex"
            >
              Book Call
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5ECE2]/16 bg-[#141414] text-[#F5ECE2] transition-colors hover:border-[#F06F36]/55 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer with Active Section Toggle Highlight */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="mt-2.5 overflow-hidden rounded-3xl border border-[#F5ECE2]/14 bg-[#0D0D0D]/98 p-3 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <ul className="grid grid-cols-2 gap-1.5">
                {NAV_LINKS.map((item) => {
                  const isActive = activeHref === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs transition-all ${
                          isActive
                            ? 'bg-[#F06F36] font-bold text-[#070707] shadow-[0_0_16px_-4px_rgba(240,111,54,0.75)]'
                            : 'font-semibold text-[#F5ECE2]/85 hover:bg-[#F06F36]/14 hover:text-[#F06F36]'
                        }`}
                      >
                        {item.label}
                        <ArrowUpRight className={`h-3.5 w-3.5 ${isActive ? 'opacity-90' : 'opacity-50'}`} />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#F06F36] px-4 py-2.5 text-xs font-bold text-[#070707]"
              >
                Book a Strategy Call
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
