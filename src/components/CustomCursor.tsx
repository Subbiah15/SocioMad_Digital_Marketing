import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

/**
 * Unified Single SOCIOMAD Custom Cursor (desktop fine-pointer only).
 * Both the outer rotated diamond outline and inner core dot share the exact
 * same 1:1 pointer coordinates so they never split into two cursors.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isDown, setIsDown] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const ok = mediaQuery.matches && !motionQuery.matches;
      setEnabled(ok);
      document.body.classList.toggle('has-custom-cursor', ok);
    };
    sync();
    mediaQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    return () => {
      document.body.classList.remove('has-custom-cursor');
      mediaQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('input, textarea, select, iframe')) {
        setVisible(false);
        return;
      }

      const interactiveEl = target.closest(
        'a, button, [role="tab"], [role="slider"], [data-cursor]'
      );
      setIsInteractive(Boolean(interactiveEl));
    };

    const handleDown = (e: PointerEvent) => {
      setIsDown(true);
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };

    const handleUp = () => setIsDown(false);
    const handleLeave = () => {
      setVisible(false);
      setIsInteractive(false);
    };
    const handleScrollOrResize = () => {
      setIsInteractive(false);
      if (window.innerWidth < 768) {
        setVisible(false);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden overflow-hidden md:block"
    >
      {/* Click Ripple Pulses */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ opacity: 0.7, scale: 0.25 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ left: r.x, top: r.y }}
            className="fixed -ml-6 -mt-6 h-12 w-12 rounded-full border border-[#F06F36]"
          />
        ))}
      </AnimatePresence>

      {/* Single Unified Cursor Position Wrapper (1:1 instant tracking, inner centering) */}
      <motion.div
        style={{ x: rawX, y: rawY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isDown ? 0.86 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="fixed top-0 left-0"
      >
        <div className="-translate-x-1/2 -translate-y-1/2 relative flex items-center justify-center">
          {/* Outer Rotated Diamond Outline — Expands & Glows on Hover */}
          <motion.div
            animate={
              isInteractive
                ? {
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    rotate: 45,
                    backgroundColor: 'rgba(240, 111, 54, 0.14)',
                    borderColor: '#F06F36',
                  }
                : {
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    rotate: 45,
                    backgroundColor: 'rgba(240, 111, 54, 0.04)',
                    borderColor: 'rgba(245, 236, 226, 0.55)',
                  }
            }
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
            className="border shadow-[0_0_22px_rgba(240,111,54,0.32)] backdrop-blur-[2px]"
          />

          {/* Centered Inner Diamond Dot locked inside the same wrapper */}
          <span
            className={`absolute h-2 w-2 rotate-45 bg-[#F06F36] shadow-[0_0_10px_#F06F36] transition-transform duration-150 ${
              isDown ? 'scale-125' : isInteractive ? 'scale-90' : 'scale-100'
            }`}
          />
        </div>
      </motion.div>
    </div>
  );
}
