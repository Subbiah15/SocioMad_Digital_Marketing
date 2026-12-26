import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowUpRight, X, CheckCircle2 } from 'lucide-react';
import {
  BRAND,
  CASE_STUDIES,
  REEL_SHOWCASE,
  WORK_CATEGORIES,
  type CaseStudy,
  type WorkCategory,
} from '../data/sociomad';

function EditorialImageFallback({ label }: { label: string }) {
  return (
    <div className="bg-arch-grid relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E0A08]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[#F06F36]/26 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#F5ECE2]/10 blur-3xl"
      />
      <div className="relative flex flex-col items-center gap-3 p-6 text-center">
        <img
          src={BRAND.assets.mark}
          alt=""
          aria-hidden="true"
          className="h-12 w-14 object-contain opacity-85"
        />
        <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5ECE2]/70">
          {label}
        </span>
      </div>
    </div>
  );
}

function ReelCard({
  item,
  index,
  isPlaying,
  withAudio,
  onHoverStart,
  onHoverEnd,
  onVideoEnded,
  cardRef,
}: {
  item: (typeof REEL_SHOWCASE)[number];
  index: number;
  isPlaying: boolean;
  withAudio: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onVideoEnded: () => void;
  cardRef: (el: HTMLAnchorElement | null) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (isPlaying) {
      vid.muted = !withAudio;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          vid.muted = true;
          vid.play().catch(() => {});
        });
      }
    } else {
      vid.pause();
      vid.currentTime = 0;
      vid.muted = true;
    }
  }, [isPlaying, withAudio]);

  return (
    <a
      ref={cardRef}
      data-reel-idx={index}
      href={item.url}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      aria-label={`Watch ${item.title} on Instagram`}
      style={{
        top: `calc(4.75rem + ${index * 10}px)`,
        zIndex: index + 1,
      }}
      className={`group mx-auto block aspect-[9/16] w-full max-w-[235px] overflow-hidden rounded-[1.35rem] border bg-[#080808] shadow-[0_-18px_50px_-14px_rgba(0,0,0,0.95)] transition-all duration-500 max-lg:sticky sm:max-w-[250px] lg:static lg:max-w-none ${
        isPlaying
          ? 'rotate-0 scale-[1.03] border-[#F06F36] shadow-[0_24px_60px_-18px_rgba(240,111,54,0.5)]'
          : `border-[#F5ECE2]/14 lg:hover:z-10 lg:hover:rotate-0 lg:hover:-translate-y-2 lg:hover:border-[#F06F36]/60 ${item.tilt}`
      }`}
    >
      <video
        ref={videoRef}
        src={item.videoSrc}
        poster={item.image}
        muted
        playsInline
        preload="metadata"
        loop={withAudio}
        onEnded={() => {
          if (!withAudio) onVideoEnded();
        }}
        className="h-full w-full object-cover"
      />
    </a>
  );
}

function CaseStudyCard({
  study,
  onSelect,
}: {
  study: CaseStudy;
  onSelect: (study: CaseStudy) => void;
}) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="sociomad-card group flex flex-col overflow-hidden bg-[#0C0C0C]">
      {/* Compact Image Top */}
      <button
        type="button"
        onClick={() => onSelect(study)}
        data-cursor="VIEW"
        className="relative aspect-[16/10] w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F06F36]"
      >
        {!imgErr ? (
          <img
            src={study.image}
            alt={study.title}
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <EditorialImageFallback label={study.category} />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#070707]/85 via-[#070707]/15 to-transparent"
        />
        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#F5ECE2]/20 bg-[#070707]/75 px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-[#F5ECE2] backdrop-blur-md">
          <span className="text-[#F06F36]">{study.index}</span>
          {study.category}
        </span>

        <div className="absolute bottom-3.5 left-3.5 rounded-xl border border-[#F06F36]/35 bg-[#070707]/82 px-3 py-1.5 backdrop-blur-md">
          <p className="tabular-nums text-lg font-extrabold leading-none text-[#F06F36]">
            {study.metricValue}
          </p>
          <p className="mt-0.5 text-[9.5px] font-semibold tracking-[0.12em] uppercase text-[#F5ECE2]/78">
            {study.metricLabel}
          </p>
        </div>
      </button>

      {/* Compact Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#F5ECE2]/48">
            {study.clientLabel}
          </p>
          <h3 className="mt-2 text-lg font-bold leading-snug tracking-[-0.02em] text-[#F5ECE2]">
            {study.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#F5ECE2]/64 sm:text-sm">
            {study.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {study.deliverables.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#F5ECE2]/10 bg-[#0A0A0A] px-2.5 py-0.5 text-[10.5px] font-medium text-[#F5ECE2]/74"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(study)}
          className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#F5ECE2]/18 bg-[#151515] px-4 py-2 text-xs font-semibold text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:bg-[#F06F36] hover:text-[#070707]"
        >
          View Case Study
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}

export function WorkPortfolio() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [autoReelIdx, setAutoReelIdx] = useState(0);
  const [hoveredReelIdx, setHoveredReelIdx] = useState<number | null>(null);
  const [mobileScrollIdx, setMobileScrollIdx] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  const reelsRef = useRef<HTMLDivElement>(null);
  const reelCardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const reelsInView = useInView(reelsRef, { amount: 0.15 });

  const filteredStudies =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === activeCategory);

  const filteredReels =
    activeCategory === 'All'
      ? REEL_SHOWCASE
      : REEL_SHOWCASE.filter((r) => r.category === activeCategory);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setAutoReelIdx(0);
    setHoveredReelIdx(null);
    setMobileScrollIdx(0);
  }, [activeCategory]);

  // Mobile/Tablet sticky-stack scroll playback: whichever Reel has climbed onto the top of the stack plays
  useEffect(() => {
    if (!isMobileViewport || filteredReels.length === 0) return;

    const updateTopStickyReel = () => {
      const elements = reelCardRefs.current.filter(
        (el): el is HTMLAnchorElement => el !== null
      );
      if (elements.length === 0) return;

      // In a sticky stack, the highest-index card whose top has reached near/above the stack zone is on top
      let active = 0;
      for (let i = 0; i < elements.length; i++) {
        const rect = elements[i].getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.42) {
          active = i;
        }
      }
      setMobileScrollIdx(active);
    };

    updateTopStickyReel();
    window.addEventListener('scroll', updateTopStickyReel, { passive: true });
    return () => window.removeEventListener('scroll', updateTopStickyReel);
  }, [isMobileViewport, filteredReels.length, activeCategory]);

  useEffect(() => {
    if (!selectedStudy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStudy(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedStudy]);

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Header + Filter Pills */}
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
            Selected Work
          </span>
          <h2 className="mt-5 text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F5ECE2]">
            Campaigns Built to{' '}
            <span className="font-serif text-[1.12em] font-normal italic text-[#F06F36]">
              Convert.
            </span>
          </h2>
          <p className="mt-3 max-w-md text-sm font-medium text-[#F5ECE2]/62 sm:text-base">
            Short-form Reels &amp; high-converting sample drops.
          </p>

          {/* Filter tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio work"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {WORK_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                    active
                      ? 'border-[#F06F36] bg-[#F06F36] text-[#070707] shadow-[0_0_24px_-6px_rgba(240,111,54,0.75)]'
                      : 'border-[#F5ECE2]/12 bg-[#0F0F0F] text-[#F5ECE2]/72 hover:border-[#F06F36]/50 hover:text-[#F5ECE2]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reels Showcase — Desktop: 5-col hover-with-audio + auto-cycle; Mobile: compact cards, scroll-to-play */}
        {filteredReels.length > 0 && (
          <div ref={reelsRef} className="mt-14">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F5ECE2]/55">
                Short-Form Reels Showcase ·{' '}
                <span className="text-[#F06F36]">
                  {isMobileViewport ? 'Scroll to Play' : 'Hover for Audio'}
                </span>
              </p>
              <a
                href={BRAND.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F06F36] hover:text-[#F5ECE2]"
              >
                Follow {BRAND.contact.instagramHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 gap-10 pb-8 lg:grid-cols-5 lg:gap-5 lg:pb-0">
              {filteredReels.map((item, idx) => {
                const activeIdx = isMobileViewport
                  ? mobileScrollIdx
                  : hoveredReelIdx !== null
                  ? hoveredReelIdx
                  : autoReelIdx % filteredReels.length;

                return (
                  <ReelCard
                    key={item.id}
                    item={item}
                    index={idx}
                    cardRef={(el) => {
                      reelCardRefs.current[idx] = el;
                    }}
                    isPlaying={reelsInView && idx === activeIdx}
                    withAudio={!isMobileViewport && hoveredReelIdx === idx}
                    onHoverStart={() => {
                      if (!isMobileViewport) setHoveredReelIdx(idx);
                    }}
                    onHoverEnd={() => {
                      if (!isMobileViewport) setHoveredReelIdx(null);
                    }}
                    onVideoEnded={() => {
                      if (!isMobileViewport) {
                        setAutoReelIdx((prev) => (prev + 1) % filteredReels.length);
                      }
                    }}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Featured Case Study Cards — Compact Grid, No Scroll Animation */}
        <div className="mt-16">
          {filteredStudies.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {filteredStudies.map((study) => (
                <CaseStudyCard
                  key={study.id}
                  study={study}
                  onSelect={setSelectedStudy}
                />
              ))}
            </div>
          ) : (
            <div className="sociomad-card overflow-hidden p-6 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                {/* Left: Clickable Website Preview Card */}
                <a
                  href="https://www.krcolleges.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block overflow-hidden rounded-2xl border border-[#F5ECE2]/14 bg-[#0A0A0A] shadow-2xl transition-all hover:border-[#F06F36]/60 lg:col-span-7"
                >
                  <div className="flex items-center justify-between border-b border-[#F5ECE2]/10 bg-[#121212] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F06F36]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F5ECE2]/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F5ECE2]/15" />
                    </div>
                    <span className="rounded-full border border-[#F5ECE2]/10 bg-[#070707] px-3 py-0.5 text-[11px] font-medium text-[#F5ECE2]/72">
                      https://www.krcolleges.in/
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F06F36] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <div className="bg-arch-grid relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A] p-5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-[#F06F36]/22 blur-3xl"
                    />

                    {/* Clean Institutional Website UI Preview (until krcolleges.in SSL cert is fixed) */}
                    <div className="relative flex h-full flex-col justify-between">
                      <div className="flex items-center justify-between border-b border-[#F5ECE2]/12 pb-3">
                        <span className="text-xs font-extrabold tracking-[0.16em] uppercase text-[#F5ECE2]">
                          KR <span className="text-[#F06F36]">COLLEGES</span>
                        </span>
                        <div className="hidden gap-4 text-[10px] font-semibold text-[#F5ECE2]/70 sm:flex">
                          <span>Admissions</span>
                          <span>Academics</span>
                          <span>Campus</span>
                          <span>Placements</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-12 items-center gap-4 py-3">
                        <div className="col-span-7 space-y-2.5">
                          <span className="inline-block rounded-full border border-[#F06F36]/40 bg-[#F06F36]/14 px-2.5 py-0.5 text-[9px] font-bold tracking-wider uppercase text-[#F06F36]">
                            Admissions 2026
                          </span>
                          <p className="text-base font-extrabold leading-tight text-[#F5ECE2] sm:text-xl">
                            K.R. Group of Institutions
                          </p>
                          <p className="text-[11px] text-[#F5ECE2]/58">
                            Arts · Science · Engineering · Management
                          </p>
                        </div>
                        <div className="col-span-5 grid grid-cols-2 gap-2">
                          <div className="rounded-xl border border-[#F5ECE2]/12 bg-[#121212] p-2.5">
                            <p className="text-sm font-extrabold text-[#F06F36]">NAAC</p>
                            <p className="text-[9px] text-[#F5ECE2]/55">Accredited</p>
                          </div>
                          <div className="rounded-xl border border-[#F5ECE2]/12 bg-[#121212] p-2.5">
                            <p className="text-sm font-extrabold text-[#F5ECE2]">100%</p>
                            <p className="text-[9px] text-[#F5ECE2]/55">Placement</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-end justify-between gap-4">
                        <p className="text-[11px] font-medium text-[#F5ECE2]/52">
                          www.krcolleges.in
                        </p>
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#F06F36]/50 bg-[#070707]/88 px-3.5 py-1.5 text-xs font-bold text-[#F5ECE2] backdrop-blur-md transition-colors group-hover:bg-[#F06F36] group-hover:text-[#070707]">
                          Visit Live Site
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </a>

                {/* Right: Project Details + Request Website Demo */}
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#F06F36]/35 bg-[#F06F36]/12 px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase text-[#F06F36]">
                    Live Website
                  </span>
                  <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-[#F5ECE2] sm:text-3xl">
                    KR Group of Institutions
                  </h3>
                  <p className="mt-2.5 text-sm font-medium text-[#F5ECE2]/66">
                    Responsive institutional portal built for fast admissions discovery and mobile clarity.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {['Responsive Web', 'Admissions Flow', 'Fast UI', 'SEO Ready'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#F5ECE2]/10 bg-[#0A0A0A] px-3 py-1 text-[11px] font-medium text-[#F5ECE2]/74"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href="https://www.krcolleges.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#F5ECE2]/18 bg-[#141414] px-5 py-3 text-sm font-semibold text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:text-[#F06F36]"
                    >
                      Open krcolleges.in
                      <ArrowUpRight className="h-4 w-4 text-[#F06F36]" />
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F06F36] px-6 py-3 text-sm font-bold text-[#070707] transition-all hover:bg-[#F5ECE2]"
                    >
                      Request Website Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070707]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[1.75rem] border border-[#F5ECE2]/16 bg-[#0F0F0F] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close case study details"
                className="sticky top-0 float-right inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5ECE2]/15 bg-[#171717] text-[#F5ECE2] hover:border-[#F06F36] hover:text-[#F06F36]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-[#F06F36]/35 bg-[#F06F36]/12 px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase text-[#F06F36]">
                {selectedStudy.index} · {selectedStudy.category}
              </span>

              <h3
                id="case-study-modal-title"
                className="mt-4 pr-8 text-2xl font-bold leading-snug text-[#F5ECE2] sm:text-3xl"
              >
                {selectedStudy.title}
              </h3>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#F5ECE2]/10 bg-[#080808] p-4">
                {selectedStudy.results.map((r) => (
                  <div key={r.label}>
                    <p className="tabular-nums text-xl font-extrabold text-[#F06F36] sm:text-2xl">
                      {r.value}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#F5ECE2]/62">
                      {r.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#F5ECE2]/74">
                <div>
                  <h4 className="mb-1.5 text-xs font-bold tracking-[0.16em] uppercase text-[#F5ECE2]">
                    The Challenge
                  </h4>
                  <p>{selectedStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="mb-1.5 text-xs font-bold tracking-[0.16em] uppercase text-[#F5ECE2]">
                    Execution Strategy
                  </h4>
                  <p>{selectedStudy.execution}</p>
                </div>
                <div>
                  <h4 className="mb-2 text-xs font-bold tracking-[0.16em] uppercase text-[#F5ECE2]">
                    Deliverables
                  </h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {selectedStudy.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-[#F5ECE2]/82">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F06F36]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 rounded-xl border border-[#F5ECE2]/10 bg-[#141414] px-4 py-2.5 text-[11px] text-[#F5ECE2]/55">
                {selectedStudy.sampleNote}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={() => setSelectedStudy(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F06F36] px-6 py-3 text-sm font-bold text-[#070707] hover:bg-[#F5ECE2]"
                >
                  Build Something Similar
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  className="rounded-full border border-[#F5ECE2]/16 px-5 py-3 text-sm font-semibold text-[#F5ECE2]/80 hover:border-[#F5ECE2]/40"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
