import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronsLeftRight, TrendingDown, TrendingUp, Sparkles } from 'lucide-react';

export function BeforeAfterShowcase() {
  const [percent, setPercent] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const draggingRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const cardScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.45], [0.55, 1]);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(12, Math.min(88, next)));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <section ref={sectionRef} className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          style={{ scale: cardScale, opacity: cardOpacity }}
          className="sociomad-card overflow-hidden p-6 sm:p-10"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <span className="eyebrow-pill">
                <Sparkles className="h-3 w-3 text-[#F06F36]" />
                The Transformation
              </span>
              <h2 className="mt-5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#F5ECE2]">
                See the Shift From Posting Randomly to{' '}
                <span className="text-[#F06F36]">Growing Intentionally.</span>
              </h2>
              <p className="mt-3 text-sm font-medium text-[#F5ECE2]/66 sm:text-base">
                Slide to compare flat posting vs. a structured SOCIOMAD growth engine.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-[#F5ECE2]/70">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5ECE2]/12 bg-[#0A0A0A] px-3.5 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#F5ECE2]/35" />
                  Before: Flat Reach
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F06F36]/35 bg-[#F06F36]/12 px-3.5 py-1.5 text-[#F5ECE2]">
                  <span className="h-2 w-2 rounded-full bg-[#F06F36]" />
                  After: Scalable System
                </span>
              </div>
            </div>

            {/* Right Interactive Split Slider */}
            <div className="lg:col-span-7">
              <div
                ref={containerRef}
                role="slider"
                tabIndex={0}
                data-cursor="DRAG"
                aria-label="Before and after SOCIOMAD marketing comparison slider"
                aria-valuemin={12}
                aria-valuemax={88}
                aria-valuenow={Math.round(percent)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setPercent((p) => Math.max(12, p - 4));
                  if (e.key === 'ArrowRight') setPercent((p) => Math.min(88, p + 4));
                }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                className="relative h-[320px] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl border border-[#F5ECE2]/14 bg-[#080808] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F06F36] sm:h-[360px]"
              >
                {/* AFTER Layer (Full underneath — crisp orange + cream growth system) */}
                <div className="bg-arch-grid absolute inset-0 flex flex-col justify-between bg-[#0E0A08] p-6 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-10 h-60 w-60 rounded-full bg-[#F06F36]/30 blur-3xl"
                  />

                  <div className="relative flex items-center justify-end gap-2">
                    <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-[#F5ECE2]/48 sm:inline">
                      Illustrative
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F06F36] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#070707]">
                      <TrendingUp className="h-3 w-3" />
                      After SOCIOMAD
                    </span>
                  </div>

                  {/* Stylized mini growth bars */}
                  <div className="relative grid grid-cols-6 items-end gap-2.5 pt-6">
                    {[38, 46, 58, 72, 86, 100].map((h, i) => (
                      <div key={i} className="flex flex-col items-center gap-1.5">
                        <div
                          className="w-full rounded-t-xl border border-[#F06F36]/40 bg-gradient-to-t from-[#F06F36]/45 via-[#F06F36] to-[#F5ECE2]/90"
                          style={{ height: `${h * 1.15}px` }}
                        />
                        <span className="text-[10px] font-semibold text-[#F5ECE2]/55">
                          W{i + 1}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="relative grid grid-cols-3 gap-2.5 border-t border-[#F06F36]/25 pt-4">
                    <div>
                      <p className="tabular-nums text-lg font-extrabold text-[#F5ECE2] sm:text-xl">
                        +312<span className="text-[#F06F36]">%</span>
                      </p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#F5ECE2]/55">
                        Organic Reach
                      </p>
                    </div>
                    <div>
                      <p className="tabular-nums text-lg font-extrabold text-[#F5ECE2] sm:text-xl">
                        4.6<span className="text-[#F06F36]">×</span>
                      </p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#F5ECE2]/55">
                        Ad ROAS
                      </p>
                    </div>
                    <div>
                      <p className="tabular-nums text-lg font-extrabold text-[#F5ECE2] sm:text-xl">
                        3.4<span className="text-[#F06F36]">×</span>
                      </p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#F5ECE2]/55">
                        Inbound DMs
                      </p>
                    </div>
                  </div>
                </div>

                {/* BEFORE Layer (Clipped from left to divider) */}
                <div
                  className="absolute inset-0 flex flex-col justify-between bg-[#090909] p-6 sm:p-7"
                  style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5ECE2]/18 bg-[#161616] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F5ECE2]/70">
                      <TrendingDown className="h-3 w-3" />
                      Before
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#F5ECE2]/35">
                      Inconsistent Feed
                    </span>
                  </div>

                  {/* Flat noisy bars */}
                  <div className="grid grid-cols-6 items-end gap-2.5 pt-6">
                    {[28, 19, 32, 22, 16, 25].map((h, i) => (
                      <div key={i} className="flex flex-col items-center gap-1.5">
                        <div
                          className="w-full rounded-t-xl border border-[#F5ECE2]/10 bg-[#232323]"
                          style={{ height: `${h * 1.15}px` }}
                        />
                        <span className="text-[10px] font-medium text-[#F5ECE2]/35">
                          W{i + 1}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 border-t border-[#F5ECE2]/10 pt-4">
                    <div>
                      <p className="tabular-nums text-lg font-bold text-[#F5ECE2]/48 sm:text-xl">
                        +14%
                      </p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#F5ECE2]/35">
                        Flat Reach
                      </p>
                    </div>
                    <div>
                      <p className="tabular-nums text-lg font-bold text-[#F5ECE2]/48 sm:text-xl">
                        1.2×
                      </p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#F5ECE2]/35">
                        Weak ROAS
                      </p>
                    </div>
                    <div>
                      <p className="tabular-nums text-lg font-bold text-[#F5ECE2]/48 sm:text-xl">
                        Low
                      </p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#F5ECE2]/35">
                        Inquiries
                      </p>
                    </div>
                  </div>
                </div>

                {/* Draggable Divider Line & Handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#F5ECE2]"
                  style={{ left: `${percent}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#070707] bg-[#F06F36] text-[#070707] shadow-[0_0_28px_rgba(240,111,54,0.8)]">
                    <ChevronsLeftRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
