import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Eye, Sparkles, Star, TrendingUp } from 'lucide-react';
import { BRAND } from '../data/sociomad';

const CLIENT_INITIALS = ['AK', 'SN', 'VM'] as const;

const EMBERS = [
  { left: '12%', bottom: '18%', size: 4, dur: '9s', delay: '0s' },
  { left: '28%', bottom: '8%', size: 3, dur: '11s', delay: '1.8s' },
  { left: '54%', bottom: '14%', size: 5, dur: '10s', delay: '0.6s' },
  { left: '72%', bottom: '20%', size: 3, dur: '8.5s', delay: '2.5s' },
  { left: '84%', bottom: '10%', size: 4, dur: '12s', delay: '1.2s' },
  { left: '42%', bottom: '26%', size: 3, dur: '9.5s', delay: '3.2s' },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hero-streaks relative overflow-hidden pt-24 pb-20 sm:pt-30 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      {/* Subtle architectural grid faded at edges */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />

      {/* Ambient floating burnt-orange embers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {EMBERS.map((e, i) => (
          <span
            key={i}
            className="ember-particle absolute rounded-full bg-[#F06F36]"
            style={
              {
                left: e.left,
                bottom: e.bottom,
                width: e.size,
                height: e.size,
                boxShadow: '0 0 12px rgba(240,111,54,0.85)',
                '--dur': e.dur,
                '--delay': e.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Bottom fade into obsidian */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070707] to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Punchy Hook, Zero Book Text */}
          <motion.div style={{ y: copyY }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5ECE2]/14 bg-[#111111]/90 px-3.5 py-1.5 text-[11.5px] font-semibold tracking-wide text-[#F5ECE2]/90 shadow-[inset_0_1px_0_rgba(240,111,54,0.38)]"
            >
              <span className="pulse-dot h-2 w-2 rounded-full bg-[#F06F36]" />
              {BRAND.contact.availability}
            </motion.div>

            <h1 className="text-[clamp(2.65rem,5.6vw,4.8rem)] font-extrabold leading-[1.03] tracking-[-0.038em] text-[#F5ECE2]">
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="block"
              >
                Socially Smart.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="text-brand-gradient block"
              >
                Creatively Mad.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="block"
              >
                Built for Growth.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#F5ECE2]/70 sm:text-base"
            >
              <span>Reels</span>
              <span className="h-1 w-1 rounded-full bg-[#F06F36]" aria-hidden="true" />
              <span>Performance Ads</span>
              <span className="h-1 w-1 rounded-full bg-[#F06F36]" aria-hidden="true" />
              <span>Brands</span>
              <span className="h-1 w-1 rounded-full bg-[#F06F36]" aria-hidden="true" />
              <span>Web</span>
              <span className="text-[#F5ECE2]/40">· by</span>
              <span className="font-bold tracking-wider text-[#F5ECE2]">{BRAND.founder.name}</span>
            </motion.p>

            {/* Dual Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                data-cursor="VIEW"
                className="group inline-flex items-center gap-2 rounded-full bg-[#F06F36] px-6 py-3 text-sm font-bold text-[#070707] transition-all duration-250 hover:bg-[#F5ECE2] hover:shadow-[0_12px_36px_-10px_rgba(240,111,54,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5ECE2]"
              >
                See Our Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                data-cursor="BOOK"
                className="inline-flex items-center gap-2 rounded-full border border-[#F5ECE2]/18 bg-[#121212]/80 px-6 py-3 text-sm font-semibold text-[#F5ECE2] backdrop-blur-md transition-all duration-250 hover:border-[#F06F36]/70 hover:bg-[#F06F36]/12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F06F36]"
              >
                Free Brand Audit
                <ArrowUpRight className="h-4 w-4 text-[#F06F36]" />
              </a>
            </motion.div>

            {/* Social Proof Stack */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <div className="flex items-center -space-x-2">
                {CLIENT_INITIALS.map((init, i) => (
                  <div
                    key={init}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#070707] text-[10px] font-bold ${
                      i === 1 ? 'bg-[#F06F36] text-[#070707]' : 'bg-[#1B1B1B] text-[#F5ECE2]'
                    }`}
                  >
                    {init}
                  </div>
                ))}
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#070707] bg-[#F5ECE2] text-[10px] font-extrabold text-[#070707]">
                  +40
                </div>
              </div>

              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-3 w-3 fill-[#F06F36] text-[#F06F36]" />
                  ))}
                </div>
                <span className="text-[11.5px] font-medium text-[#F5ECE2]/64">
                  Built for ambitious brands &amp; founders
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column — Parallax Studio Card with Breathing Mark */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div
              data-cursor="SCROLL"
              className="relative overflow-hidden rounded-[1.75rem] border border-[#F5ECE2]/14 bg-[#0B0B0B]/92 p-6 shadow-[0_32px_90px_-30px_rgba(240,111,54,0.45),inset_0_1px_0_rgba(240,111,54,0.5)] sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#F06F36]/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#F06F36]/14 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="bg-arch-grid pointer-events-none absolute inset-0 opacity-45"
              />

              <div className="relative flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F06F36]/30 bg-[#F06F36]/10 px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-[#F5ECE2]">
                  <Sparkles className="h-3 w-3 text-[#F06F36]" />
                  Digital Studio
                </span>
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F5ECE2]/48">
                  {BRAND.contact.instagramHandle}
                </span>
              </div>

              {/* Animated Floating Brand Emblem */}
              <div className="relative my-9 flex flex-col items-center text-center sm:my-11">
                <div className="animate-float-slow relative mb-5 flex h-24 w-28 items-center justify-center rounded-3xl border border-[#F06F36]/35 bg-[#0F0F0F]/90 p-4 shadow-[0_0_55px_-10px_rgba(240,111,54,0.6)]">
                  <img
                    src={BRAND.assets.mark}
                    alt="SOCIOMAD emblem"
                    className="h-full w-full object-contain drop-shadow-[0_0_16px_rgba(240,111,54,0.55)]"
                  />
                </div>
                <p className="text-2xl leading-tight font-medium tracking-[-0.02em] text-[#F5ECE2] sm:text-3xl">
                  Let&apos;s build something
                  <br />
                  <span className="font-serif text-4xl font-normal italic text-[#F06F36] sm:text-5xl">
                    remarkable.
                  </span>
                </p>
              </div>

              {/* Crisp Mini KPI Strip */}
              <div className="relative grid grid-cols-2 gap-3">
                <motion.div
                  whileHover={{ y: -3, borderColor: 'rgba(240,111,54,0.5)' }}
                  className="rounded-2xl border border-[#F5ECE2]/10 bg-[#121212]/88 p-3.5 backdrop-blur-sm transition-colors"
                >
                  <div className="flex items-center justify-between text-[#F06F36]">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5ECE2]/45">
                      ROAS
                    </span>
                  </div>
                  <p className="tabular-nums mt-2 text-2xl font-extrabold text-[#F5ECE2]">
                    4.8<span className="text-[#F06F36]">×</span>
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3, borderColor: 'rgba(240,111,54,0.5)' }}
                  className="rounded-2xl border border-[#F5ECE2]/10 bg-[#121212]/88 p-3.5 backdrop-blur-sm transition-colors"
                >
                  <div className="flex items-center justify-between text-[#F06F36]">
                    <Eye className="h-4 w-4" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5ECE2]/45">
                      Reach
                    </span>
                  </div>
                  <p className="tabular-nums mt-2 text-2xl font-extrabold text-[#F5ECE2]">
                    1.2M<span className="text-[#F06F36]">+</span>
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
