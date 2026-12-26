import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/sociomad';

export function BrandMarquee() {
  return (
    <section
      aria-label="Industries and capabilities"
      className="relative border-y border-[#F5ECE2]/[0.07] bg-[#070707] py-12 sm:py-14"
    >
      <div className="mx-auto mb-7 max-w-6xl px-5 text-center sm:px-6">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F5ECE2]/50">
          Built for Ambitious Brands Across <span className="text-[#F06F36]">Every High-Growth Niche</span>
        </p>
      </div>

      <div className="marquee-wrapper marquee-mask flex flex-col gap-3.5 overflow-hidden">
        {/* Row 1 — Scrolling Left */}
        <div className="flex w-max animate-marquee-left items-center gap-4">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="inline-flex items-center gap-4 whitespace-nowrap text-lg font-extrabold tracking-[0.09em] text-[#F5ECE2]/78 transition-colors hover:text-[#F06F36] sm:text-2xl"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#F06F36]/80"
              />
            </span>
          ))}
        </div>

        {/* Row 2 — Scrolling Right */}
        <div className="flex w-max animate-marquee-right items-center gap-3">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="inline-flex items-center rounded-full border border-[#F5ECE2]/10 bg-[#0F0F0F] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#F5ECE2]/68 transition-colors hover:border-[#F06F36]/45 hover:text-[#F5ECE2] sm:text-[13px]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
