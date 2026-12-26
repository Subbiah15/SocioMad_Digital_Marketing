import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Layers, Rocket, TrendingUp } from 'lucide-react';
import { BRAND, PROCESS_STAGES } from '../data/sociomad';

const STAGE_ICONS = [Compass, Layers, Rocket, TrendingUp] as const;

export function ProcessSticky() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentStage = PROCESS_STAGES[activeIdx];

  return (
    <section id="process" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Stacked Stage Cards with Progress Dots (portfoliothiru + digimarketrix blend) */}
          <div className="lg:col-span-6">
            <span className="eyebrow-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
              How We Work
            </span>
            <h2 className="mt-5 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F5ECE2]">
              A Repeatable System for{' '}
              <span className="text-brand-gradient">Compound Growth.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm font-medium text-[#F5ECE2]/64 sm:text-base">
              Four crisp stages from audit to scale — zero guesswork.
            </p>

            <div className="mt-9 space-y-4">
              {PROCESS_STAGES.map((stage, idx) => {
                const Icon = STAGE_ICONS[idx];
                const isActive = idx === activeIdx;

                return (
                  <motion.button
                    key={stage.step}
                    type="button"
                    data-cursor="STEP"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className={`group w-full rounded-[1.5rem] border p-6 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-[#F06F36]/55 bg-[#120D0A] shadow-[0_18px_48px_-24px_rgba(240,111,54,0.45),inset_0_1px_0_rgba(240,111,54,0.4)]'
                        : 'border-[#F5ECE2]/10 bg-[#0D0D0D] hover:border-[#F5ECE2]/22'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      {/* 4 progress dots */}
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {PROCESS_STAGES.map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            className={`h-2 w-2 rounded-full transition-colors ${
                              dotIdx <= idx
                                ? 'bg-[#F06F36]'
                                : 'bg-[#F5ECE2]/18'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-full border border-[#F5ECE2]/12 bg-[#070707] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase text-[#F5ECE2]/65">
                          {stage.label}
                        </span>
                        <span className="tabular-nums text-xs font-bold text-[#F06F36]">
                          {stage.step}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isActive
                            ? 'border-[#F06F36]/50 bg-[#F06F36] text-[#070707]'
                            : 'border-[#F5ECE2]/12 bg-[#161616] text-[#F06F36]'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#F5ECE2]">
                          {stage.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#F5ECE2]/64">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F06F36] px-6 py-3.5 text-sm font-bold text-[#070707] transition-all hover:bg-[#F5ECE2]"
            >
              Book a 15-Min Discovery Call
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Right: Sticky Orbital Growth Engine Diagram (digimarketrix finish) */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#F5ECE2]/12 bg-[#0B0B0B] p-8 shadow-[0_30px_80px_-30px_rgba(240,111,54,0.3)] sm:p-10">
              <div
                aria-hidden="true"
                className="bg-arch-grid pointer-events-none absolute inset-0 opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#F06F36]/18 to-transparent"
              />

              {/* Circular Cycle Visual */}
              <div className="relative mx-auto flex aspect-square max-w-[380px] items-center justify-center">
                {/* Outer Ring + Always-On Second Circle Orbital Animation */}
                <svg
                  viewBox="0 0 360 360"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="innerOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F06F36" stopOpacity="0.95" />
                      <stop offset="50%" stopColor="#F5ECE2" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#F06F36" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>

                  {/* Outer track */}
                  <circle
                    cx="180"
                    cy="180"
                    r="138"
                    fill="none"
                    stroke="rgba(245,236,226,0.12)"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                  />

                  {/* Second circle base */}
                  <circle
                    cx="180"
                    cy="180"
                    r="98"
                    fill="none"
                    stroke="rgba(240,111,54,0.22)"
                    strokeWidth="1.5"
                  />

                  {/* Always-on continuous rotating energy arc + orbiting spark on the second circle (exact 180,180 pivot) */}
                  <g>
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="0 180 180"
                      to="360 180 180"
                      dur="10s"
                      repeatCount="indefinite"
                    />
                    <circle
                      cx="180"
                      cy="180"
                      r="98"
                      fill="none"
                      stroke="url(#innerOrbitGrad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="175 441"
                    />
                    <circle cx="278" cy="180" r="4" fill="#F5ECE2" />
                    <circle cx="278" cy="180" r="8" fill="rgba(240,111,54,0.45)" />
                  </g>

                  {/* Counter-rotating subtle dashed pulse on second circle (exact 180,180 pivot) */}
                  <circle
                    cx="180"
                    cy="180"
                    r="86"
                    fill="none"
                    stroke="rgba(245,236,226,0.14)"
                    strokeWidth="1"
                    strokeDasharray="3 10"
                  >
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="360 180 180"
                      to="0 180 180"
                      dur="22s"
                      repeatCount="indefinite"
                    />
                  </circle>

                  {/* Active stage outer arc (exact 180,180 pivot via transformBox view-box) */}
                  <motion.circle
                    cx="180"
                    cy="180"
                    r="138"
                    fill="none"
                    stroke="#F06F36"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="217 867"
                    initial={false}
                    animate={{ rotate: activeIdx * 90 - 135 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: '180px 180px', transformBox: 'view-box' }}
                  />
                </svg>

                {/* Center Brand Emblem with subtle breathing halo */}
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 38px -8px rgba(240,111,54,0.45)',
                      '0 0 64px -4px rgba(240,111,54,0.75)',
                      '0 0 38px -8px rgba(240,111,54,0.45)',
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
                  className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[#F06F36]/45 bg-[#0F0F0F] p-5"
                >
                  <img
                    src={BRAND.assets.mark}
                    alt="SOCIOMAD Growth Cycle"
                    className="h-12 w-14 object-contain"
                  />
                  <span className="mt-1 text-[10px] font-bold tracking-[0.16em] uppercase text-[#F06F36]">
                    {currentStage.step} / 04
                  </span>
                </motion.div>

                {/* 4 Orbit Nodes */}
                {[
                  { label: 'Audit', pos: 'top-2 left-1/2 -translate-x-1/2', idx: 0 },
                  { label: 'Create', pos: 'right-1 top-1/2 -translate-y-1/2', idx: 1 },
                  { label: 'Launch', pos: 'bottom-2 left-1/2 -translate-x-1/2', idx: 2 },
                  { label: 'Scale', pos: 'left-1 top-1/2 -translate-y-1/2', idx: 3 },
                ].map((node) => {
                  const isNodeActive = activeIdx === node.idx;
                  return (
                    <button
                      key={node.label}
                      type="button"
                      onClick={() => setActiveIdx(node.idx)}
                      className={`absolute z-10 rounded-full border px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase transition-all ${node.pos} ${
                        isNodeActive
                          ? 'border-[#F06F36] bg-[#F06F36] text-[#070707] shadow-[0_0_24px_rgba(240,111,54,0.7)]'
                          : 'border-[#F5ECE2]/16 bg-[#141414] text-[#F5ECE2]/78 hover:border-[#F06F36]/60'
                      }`}
                    >
                      {node.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Deliverable Bar */}
              <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F5ECE2]/12 bg-[#070707]/88 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#F06F36]">
                    Active Stage Deliverable
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#F5ECE2]">
                    {currentStage.deliverable}
                  </p>
                </div>
                <span className="tabular-nums rounded-full border border-[#F06F36]/35 bg-[#F06F36]/12 px-3 py-1 text-xs font-bold text-[#F06F36]">
                  {currentStage.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
