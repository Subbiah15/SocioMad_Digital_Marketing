import { type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Play, Search, TrendingUp, ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/sociomad';

/**
 * Interactive bespoke mini-visual scene for each of the 7 service cards.
 */
function ServiceVisual({ type }: { type: ServiceItem['visual'] }) {
  if (type === 'social') {
    return (
      <div className="relative flex h-40 w-full items-center gap-2 overflow-hidden rounded-2xl border border-[#F5ECE2]/10 bg-[#070707] p-2.5 sm:h-44 sm:gap-2.5 sm:p-3 lg:h-60 lg:p-4">
        <div className="relative h-full w-16 shrink-0 overflow-hidden rounded-xl border border-[#F5ECE2]/12 sm:w-24">
          <img
            src="/images/case-hospitality.jpg"
            alt="Social feed sample"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="relative h-full w-16 shrink-0 overflow-hidden rounded-xl border border-[#F06F36]/35 sm:w-24">
          <img
            src="/images/case-social.jpg"
            alt="Social drop sample"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="flex h-full min-w-0 flex-1 flex-col justify-between rounded-xl border border-[#F5ECE2]/10 bg-[#101010] p-2.5 sm:p-3">
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#F06F36]/18 px-2 py-0.5 text-[10px] font-bold text-[#F06F36]">
            <TrendingUp className="h-3 w-3" /> Live
          </span>
          <div className="mt-2 flex h-16 items-end gap-1.5">
            {[35, 52, 46, 78, 100].map((h, i) => (
              <motion.span
                key={i}
                initial={{ height: '16%' }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: i * 0.08 }}
                className="w-full rounded-t-md bg-gradient-to-t from-[#F06F36]/45 via-[#F06F36] to-[#F5ECE2]/85"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'branding') {
    return (
      <div className="relative flex h-40 w-full items-center justify-center gap-3 overflow-hidden rounded-2xl border border-[#F5ECE2]/10 bg-[#070707] p-4 sm:h-44 lg:h-60">
        <motion.div
          whileHover={{ rotate: -6, y: -4 }}
          className="flex h-24 w-20 flex-col justify-between rounded-xl border border-[#F5ECE2]/20 bg-[#070707] p-2.5 shadow-xl"
        >
          <span className="h-3 w-3 rounded-full bg-[#F06F36]" />
          <span className="text-[9px] font-bold tracking-wider text-[#F5ECE2]/65">#070707</span>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.06, y: -6 }}
          className="flex h-28 w-24 flex-col justify-between rounded-xl bg-[#F06F36] p-3 text-[#070707] shadow-[0_14px_34px_-10px_rgba(240,111,54,0.75)]"
        >
          <span className="font-serif text-3xl italic leading-none">Aa</span>
          <span className="text-[9px] font-extrabold tracking-wider">#F06F36</span>
        </motion.div>
        <motion.div
          whileHover={{ rotate: 6, y: -4 }}
          className="flex h-24 w-20 flex-col justify-between rounded-xl bg-[#F5ECE2] p-2.5 text-[#070707] shadow-xl"
        >
          <span className="text-[9px] font-black tracking-widest">ID</span>
          <span className="text-[9px] font-extrabold tracking-wider">#F5ECE2</span>
        </motion.div>
      </div>
    );
  }

  if (type === 'ads') {
    return (
      <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#F5ECE2]/10 bg-[#070707] p-4 sm:h-44 lg:h-60 lg:p-5">
        <div className="flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-[#F5ECE2]/50">
          <span>ROAS Curve</span>
          <span className="text-[#F06F36]">▲ 4.8×</span>
        </div>
        <svg viewBox="0 0 260 80" className="h-24 w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="adsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F06F36" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F06F36" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 4 68 C 48 64, 72 48, 118 42 C 160 36, 188 18, 252 8"
            fill="none"
            stroke="#F06F36"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          <path
            d="M 4 68 C 48 64, 72 48, 118 42 C 160 36, 188 18, 252 8 L 252 78 L 4 78 Z"
            fill="url(#adsGrad)"
          />
          <circle cx="252" cy="8" r="5" fill="#F5ECE2" stroke="#F06F36" strokeWidth="2.5" />
        </svg>
      </div>
    );
  }

  if (type === 'reels') {
    return (
      <div className="relative flex h-40 w-full items-center gap-2.5 overflow-hidden rounded-2xl border border-[#F5ECE2]/10 bg-[#070707] p-2.5 sm:h-44 sm:gap-3 sm:p-3 lg:h-60 lg:p-4">
        <div className="relative h-full w-16 shrink-0 overflow-hidden rounded-xl border border-[#F06F36]/40 sm:w-20">
          <img
            src="/images/reel-studio.jpg"
            alt="Reels studio shoot"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-[#070707]/35">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F06F36] text-[#070707]">
              <Play className="ml-0.5 h-3 w-3 fill-current" />
            </span>
          </span>
        </div>
        <div className="relative h-full w-16 shrink-0 overflow-hidden rounded-xl border border-[#F5ECE2]/14 sm:w-20">
          <img
            src="/images/reel-commerce.jpg"
            alt="Reels commerce ad"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="flex h-full min-w-0 flex-1 flex-col justify-between rounded-xl border border-[#F5ECE2]/10 bg-[#101010] p-2.5 sm:p-3">
          <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#F5ECE2]/55">
            Retention Wave
          </span>
          <div className="flex h-14 items-end gap-1">
            {[0.8, 0.9, 1.1, 0.7, 1.2, 0.85, 1.0, 0.75, 1.05, 0.9].map((d, i) => (
              <span
                key={i}
                className="eq-bar h-full flex-1 rounded-full bg-gradient-to-t from-[#F06F36]/55 to-[#F5ECE2]"
                style={
                  {
                    '--eq-dur': `${d}s`,
                    '--eq-delay': `${i * 0.12}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'web') {
    return (
      <div className="relative flex h-40 w-full items-end justify-center overflow-hidden rounded-2xl border border-[#F5ECE2]/10 bg-[#070707] px-5 pt-4 sm:h-44 lg:h-60">
        <div className="w-full translate-y-1 rounded-t-xl border border-b-0 border-[#F5ECE2]/16 bg-[#111111] p-3.5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F06F36]" />
              <span className="h-2 w-2 rounded-full bg-[#F5ECE2]/25" />
              <span className="h-2 w-2 rounded-full bg-[#F5ECE2]/15" />
            </div>
            <span className="rounded-full bg-[#F06F36]/18 px-2 py-0.5 text-[9px] font-bold text-[#F06F36]">
              99 Perf
            </span>
          </div>
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-7 space-y-2">
              <div className="h-3 w-4/5 rounded-full bg-[#F5ECE2]/85" />
              <div className="h-2 w-3/5 rounded-full bg-[#F5ECE2]/30" />
              <div className="mt-2 h-5 w-20 rounded-full bg-[#F06F36]" />
            </div>
            <div className="col-span-5 h-20 rounded-lg border border-[#F06F36]/30 bg-gradient-to-br from-[#F06F36]/25 to-[#070707]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'fullstack') {
    return (
      <div className="relative flex h-40 w-full items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#F5ECE2]/10 bg-[#070707] px-3.5 py-4 sm:h-44 sm:px-5 lg:h-60 lg:px-6">
        {[
          { tag: 'CLIENT UI', title: 'React / Next.js' },
          { tag: 'API LAYER', title: 'Node & Auth' },
          { tag: 'CLOUD DB', title: 'Live Sync' },
        ].map((node, i) => (
          <div key={node.tag} className="flex flex-1 items-center gap-2">
            <div className="w-full rounded-xl border border-[#F5ECE2]/12 bg-[#101010] p-2.5 transition-colors group-hover:border-[#F06F36]/40">
              <span className="inline-flex items-center gap-1 text-[9px] font-bold tracking-[0.12em] text-[#F06F36]">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
                {node.tag}
              </span>
              <p className="mt-1.5 text-[11px] font-bold text-[#F5ECE2] sm:text-xs">{node.title}</p>
            </div>
            {i < 2 && (
              <span
                aria-hidden="true"
                className="hidden h-px w-3 shrink-0 bg-gradient-to-r from-[#F06F36] to-[#F5ECE2]/40 sm:block"
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  // SEO rank climb
  return (
    <div className="relative flex h-40 w-full flex-col justify-center gap-2 overflow-hidden rounded-2xl border border-[#F5ECE2]/10 bg-[#070707] p-4 sm:h-44 lg:h-60 lg:gap-3 lg:p-5">
      {[
        { rank: '#1', label: 'yourbrand.com', active: true },
        { rank: '#4', label: 'Competitor A', active: false },
        { rank: '#8', label: 'Competitor B', active: false },
      ].map((row) => (
        <div
          key={row.rank}
          className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs transition-transform duration-300 ${
            row.active
              ? 'border-[#F06F36]/55 bg-[#F06F36]/14 font-bold text-[#F5ECE2] group-hover:translate-x-1'
              : 'border-[#F5ECE2]/[0.06] bg-[#101010] text-[#F5ECE2]/40'
          }`}
        >
          <span className="flex items-center gap-2">
            <Search className={`h-3 w-3 ${row.active ? 'text-[#F06F36]' : 'text-[#F5ECE2]/30'}`} />
            {row.label}
          </span>
          <span className={row.active ? 'text-[#F06F36]' : ''}>{row.rank}</span>
        </div>
      ))}
    </div>
  );
}

export function ServicesBento() {
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    // Note: Do NOT add overflow-hidden here so position: sticky works cleanly on every card!
    <section id="services" className="relative py-20 sm:py-26">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:max-w-6xl lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-xl text-center"
        >
          <span className="eyebrow-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
            What We Offer
          </span>
          <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.15rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F5ECE2]">
            Built to Stop Scrolls &amp;{' '}
            <span className="text-brand-gradient">Scale Sales.</span>
          </h2>
        </motion.div>

        {/* Reference-style Sticky Stacking 7-Card Deck (Mobile & Desktop) */}
        <div className="relative space-y-6 pb-8">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              data-cursor="EXPLORE"
              onMouseMove={handleMouseMove}
              style={{
                top: `calc(4.6rem + ${index * 12}px)`,
                zIndex: index + 1,
              }}
              className="sociomad-card spotlight-card sticky grid w-full min-w-0 items-center gap-6 overflow-hidden border-[#F5ECE2]/12 bg-[#0B0B0B] p-5 shadow-[0_-20px_50px_-14px_rgba(0,0,0,0.95)] sm:p-8 lg:min-h-[340px] lg:grid-cols-12 lg:gap-10 lg:p-11"
            >
              {/* Left Info Half */}
              <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="tabular-nums text-[11px] font-bold tracking-[0.2em] text-[#F5ECE2]/42">
                    {service.number}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-[10.5px] font-bold tracking-wide ${
                      service.tone === 'orange'
                        ? 'border-[#F06F36]/40 bg-[#F06F36]/14 text-[#F06F36]'
                        : 'border-[#F5ECE2]/18 bg-[#F5ECE2]/10 text-[#F5ECE2]'
                    }`}
                  >
                    {service.metric}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-[-0.025em] text-[#F5ECE2] sm:text-3xl lg:text-[34px]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm font-medium text-[#F5ECE2]/66 sm:text-base">
                  {service.hook}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#F5ECE2]/10 bg-[#121212] px-3 py-1 text-[11px] font-medium text-[#F5ECE2]/76"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    aria-label={`Inquire about ${service.title}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5ECE2]/16 bg-[#141414] text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:bg-[#F06F36] hover:text-[#070707]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right Animated Visual Half */}
              <div className="min-w-0 lg:col-span-6">
                <ServiceVisual type={service.visual} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
