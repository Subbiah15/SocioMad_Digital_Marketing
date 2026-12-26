import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { STATS, TESTIMONIALS } from '../data/sociomad';

function AnimatedCounter({
  value,
  suffix,
  decimals,
}: {
  value: number;
  suffix: string;
  decimals: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals)}
      <span className="text-[#F06F36]">{suffix}</span>
    </span>
  );
}

export function StatsAndTestimonials() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Stats Band (portfoliothiru giant numerals) */}
        <div className="mb-20 border-y border-[#F5ECE2]/[0.08] py-12 sm:py-16">
          <p className="mb-10 text-center text-xs font-semibold tracking-[0.22em] uppercase text-[#F5ECE2]/50">
            Numbers That <span className="text-[#F06F36]">Drive Decisions</span>
          </p>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em] text-[#F5ECE2]">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </p>
                <p className="mt-2.5 text-xs font-medium leading-relaxed text-[#F5ECE2]/60 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
            Client Words
          </span>
          <h2 className="mt-5 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F5ECE2]">
            Trusted by Founders Who{' '}
            <span className="font-serif text-[1.12em] font-normal italic text-[#F06F36]">
              Care
            </span>{' '}
            About Craft.
          </h2>
          <p className="mt-3 text-xs text-[#F5ECE2]/48">
            Sample partner reviews — easily editable in src/data/sociomad.ts
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 pb-6 md:grid-cols-2 md:gap-5 md:pb-0">
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
              style={{
                top: `calc(5.2rem + ${idx * 12}px)`,
                zIndex: idx + 1,
              }}
              className="sociomad-card relative flex min-w-0 flex-col justify-between bg-[#0C0C0C] p-6 shadow-[0_-18px_45px_-12px_rgba(0,0,0,0.95)] max-md:sticky sm:p-8 md:static md:shadow-none"
            >
              <Quote
                aria-hidden="true"
                className="pointer-events-none absolute top-6 right-6 h-8 w-8 text-[#F06F36]/20"
              />

              <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-[#F06F36] text-[#F06F36]"
                  />
                ))}
              </div>

              <blockquote className="mt-5 text-[15px] leading-relaxed text-[#F5ECE2]/82 sm:text-base">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-[#F5ECE2]/[0.07] pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F06F36]/40 bg-[#F06F36]/14 text-xs font-extrabold text-[#F5ECE2]">
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#F5ECE2]">{item.name}</p>
                  <p className="text-xs text-[#F5ECE2]/55">{item.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
