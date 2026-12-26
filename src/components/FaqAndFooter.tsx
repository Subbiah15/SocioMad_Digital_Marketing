import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Plus,
} from 'lucide-react';
import { BRAND, FAQS, NAV_LINKS } from '../data/sociomad';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <span className="eyebrow-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
              FAQ
            </span>
            <h2 className="mt-5 text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#F5ECE2]">
              Got Questions?
              <br />
              <span className="text-[#F06F36]">We&apos;ve Got Clarity.</span>
            </h2>
            <p className="mt-3 max-w-xs text-sm font-medium text-[#F5ECE2]/62">
              Quick answers. Still stuck? Ping us directly.
            </p>
            <a
              href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              data-cursor="CHAT"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#F5ECE2]/18 bg-[#121212] px-5 py-2.5 text-sm font-semibold text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:text-[#F06F36]"
            >
              Ask on WhatsApp
              <ArrowUpRight className="h-4 w-4 text-[#F06F36]" />
            </a>
          </div>

          {/* Right Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#F06F36]/45 bg-[#120D0A]'
                      : 'border-[#F5ECE2]/10 bg-[#0D0D0D] hover:border-[#F5ECE2]/22'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[15px] font-semibold text-[#F5ECE2] sm:text-base">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#F06F36] bg-[#F06F36] text-[#070707]'
                          : 'border-[#F5ECE2]/14 bg-[#151515] text-[#F5ECE2]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#F5ECE2]/68">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer-streaks relative overflow-hidden border-t border-[#F5ECE2]/10 pt-20 pb-24 sm:pb-24">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-6">
            <a href="#top" className="inline-block">
              <img
                src={BRAND.assets.wordmarkDark}
                alt="SOCIOMAD — Socially Smart Creatively Mad"
                className="h-14 w-auto object-contain sm:h-16"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm text-[#F5ECE2]/62">
              {BRAND.motto}. Led by{' '}
              <span className="font-semibold text-[#F5ECE2]">
                {BRAND.founder.name}
              </span>
              .
            </p>
          </div>

          {/* Sitemap */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F06F36]">
              Sitemap
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#F5ECE2]/68 transition-colors hover:text-[#F06F36]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F06F36]">
              Connect
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={BRAND.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5ECE2]/16 bg-[#111111] text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:bg-[#F06F36] hover:text-[#070707]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BRAND.contact.phoneHref}
                aria-label="Phone"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5ECE2]/16 bg-[#111111] text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:bg-[#F06F36] hover:text-[#070707]"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={BRAND.contact.emailHref}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5ECE2]/16 bg-[#111111] text-[#F5ECE2] transition-all hover:border-[#F06F36] hover:bg-[#F06F36] hover:text-[#070707]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-5 text-xs text-[#F5ECE2]/58">{BRAND.contact.phoneDisplay}</p>
            <p className="mt-1 text-xs text-[#F5ECE2]/58">{BRAND.contact.email}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#F5ECE2]/10 pt-6 text-center text-xs text-[#F5ECE2]/48 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p>
            Founded by <span className="text-[#F5ECE2]/80">{BRAND.founder.name}</span> ·{' '}
            {BRAND.contact.instagramHandle}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${BRAND.contact.whatsappNumber}?text=${encodeURIComponent(
        `Hi ${BRAND.founder.firstName}! I saw the SOCIOMAD website and would love to discuss digital marketing for my brand.`
      )}`}
      target="_blank"
      rel="noreferrer"
      data-cursor="CHAT"
      aria-label="Chat with SOCIOMAD on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#F06F36]/45 bg-[#0D0D0D]/92 py-2.5 pr-4 pl-2.5 text-xs font-bold text-[#F5ECE2] shadow-[0_12px_40px_-8px_rgba(240,111,54,0.55)] backdrop-blur-xl transition-all hover:scale-105 hover:border-[#F5ECE2] hover:bg-[#F06F36] hover:text-[#070707]"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F06F36] text-[#070707] transition-colors group-hover:bg-[#070707] group-hover:text-[#F5ECE2]">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
