import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Mail, Phone, UserRound, Zap } from 'lucide-react';
import { BRAND } from '../data/sociomad';

export function AboutFounder() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative py-20 sm:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Portrait Frame (drop-in swap at public/images/founder-portrait.jpg) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto max-w-md lg:max-w-none" data-cursor="FOUNDER">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#F06F36]/32 via-transparent to-[#F5ECE2]/10 opacity-75 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-[#F5ECE2]/14 bg-[#0E0E0E] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.95)]">
                {!imgError ? (
                  <img
                    src={BRAND.founder.portraitPath}
                    alt={`${BRAND.founder.name} — ${BRAND.founder.role} of ${BRAND.name}`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="bg-arch-grid relative flex h-full w-full flex-col items-center justify-center bg-[#0D0D0D] p-8 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#F06F36]/45 bg-[#141414]">
                      <UserRound className="h-12 w-12 text-[#F06F36]" strokeWidth={1.5} />
                    </div>
                    <p className="mt-5 text-base font-bold tracking-[0.16em] uppercase text-[#F5ECE2]">
                      {BRAND.founder.name}
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070707]/90 via-[#070707]/35 to-transparent"
                />

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-[#F5ECE2]/14 bg-[#0B0B0B]/84 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#F5ECE2]">
                      {BRAND.founder.name}
                    </p>
                    <p className="text-[11px] font-medium text-[#F06F36]">
                      {BRAND.founder.role} · {BRAND.name}
                    </p>
                  </div>
                  <img
                    src={BRAND.assets.mark}
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-7 object-contain opacity-90"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Crisp Visual Pillars Instead of Paragraphs */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="eyebrow-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
              Meet the Founder
            </span>

            <h2 className="mt-5 text-[clamp(2.1rem,3.8vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F5ECE2]">
              Strategy Meets{' '}
              <span className="font-serif text-[1.14em] font-normal italic text-[#F06F36]">
                Creative
              </span>{' '}
              Madness.
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="text-sm font-extrabold tracking-[0.2em] uppercase text-[#F06F36]">
                {BRAND.founder.name}
              </p>
              <span className="h-1 w-1 rounded-full bg-[#F5ECE2]/35" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F5ECE2]/60">
                {BRAND.founder.role}
              </p>
            </div>

            <p className="mt-5 max-w-lg text-lg font-medium leading-snug text-[#F5ECE2]/82 sm:text-xl">
              {BRAND.founder.hook}
            </p>

            {/* 3 Scannable Visual Pillar Tiles */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {BRAND.founder.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-[#F5ECE2]/10 bg-[#0F0F0F] p-4 transition-colors hover:border-[#F06F36]/45"
                >
                  <Zap className="h-4 w-4 text-[#F06F36]" />
                  <p className="mt-3 text-sm font-bold text-[#F5ECE2]">{pillar.label}</p>
                  <p className="mt-0.5 text-xs text-[#F5ECE2]/56">{pillar.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                data-cursor="BOOK"
                className="inline-flex items-center gap-2 rounded-full bg-[#F06F36] px-6 py-3 text-sm font-bold text-[#070707] transition-all hover:bg-[#F5ECE2] hover:shadow-[0_12px_32px_-10px_rgba(240,111,54,0.7)]"
              >
                Talk to {BRAND.founder.firstName}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={BRAND.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  aria-label="SOCIOMAD on Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5ECE2]/14 bg-[#111111] text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:bg-[#F06F36] hover:text-[#070707]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.contact.phoneHref}
                  data-cursor="CALL"
                  aria-label="Call Vishnu S"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5ECE2]/14 bg-[#111111] text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:bg-[#F06F36] hover:text-[#070707]"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.contact.emailHref}
                  data-cursor="MAIL"
                  aria-label="Email SOCIOMAD"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5ECE2]/14 bg-[#111111] text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:bg-[#F06F36] hover:text-[#070707]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
