import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND } from '../data/sociomad';

interface ContactSectionProps {
  selectedPlan: string;
}

const SERVICE_OPTIONS = [
  'Growth Retainer',
  'Brand Launch Sprint',
  'Social Media Management',
  'Meta / Google Ads',
  'Reels & Video Strategy',
  'Website & Landing Page',
  'Full-Stack Web App',
] as const;

export function ContactSection({ selectedPlan }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [contact, setContact] = useState('');
  const [interest, setInterest] = useState<string>(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPlan) setInterest(selectedPlan);
  }, [selectedPlan]);

  const buildWhatsAppUrl = () => {
    const text = [
      `Hi ${BRAND.founder.firstName}! I'd like to talk about working with SOCIOMAD.`,
      name ? `Name: ${name}` : '',
      brandName ? `Brand / IG: ${brandName}` : '',
      contact ? `Email / Phone: ${contact}` : '',
      interest ? `Interested in: ${interest}` : '',
      message ? `Goals: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${BRAND.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Top Conversion Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#F5ECE2]/14 bg-[#0B0B0B] shadow-[0_32px_90px_-36px_rgba(240,111,54,0.45),inset_0_1px_0_rgba(240,111,54,0.4)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-[#F06F36]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#F06F36]/14 blur-3xl"
          />

          <div className="relative grid lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="flex min-w-0 flex-col justify-between border-b border-[#F5ECE2]/10 p-5 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
              <div>
                <span className="eyebrow-pill">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
                  Contact Us
                </span>

                <h2 className="mt-5 text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F5ECE2]">
                  Let&apos;s Build Something{' '}
                  <span className="font-serif text-[1.12em] font-normal italic text-[#F06F36]">
                    Remarkable.
                  </span>
                </h2>

                <p className="mt-3 text-sm font-medium text-[#F5ECE2]/66">
                  Free 15-min audit or direct WhatsApp ping.
                </p>

                {/* Direct Contact Cards (Exact details from SOCIOMAD_Card_Pdf.pdf) */}
                <div className="mt-8 space-y-3">
                  <a
                    href={BRAND.contact.phoneHref}
                    data-cursor="CALL"
                    className="group flex items-center gap-4 rounded-2xl border border-[#F5ECE2]/10 bg-[#111111]/85 p-4 transition-all hover:border-[#F06F36]/55"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F06F36] text-[#070707]">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#F5ECE2]/48">
                        Call / WhatsApp
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-[#F5ECE2] group-hover:text-[#F06F36]">
                        {BRAND.contact.phoneDisplay}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#F5ECE2]/40 group-hover:text-[#F06F36]" />
                  </a>

                  <a
                    href={BRAND.contact.emailHref}
                    data-cursor="MAIL"
                    className="group flex items-center gap-4 rounded-2xl border border-[#F5ECE2]/10 bg-[#111111]/85 p-4 transition-all hover:border-[#F06F36]/55"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F06F36] text-[#070707]">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#F5ECE2]/48">
                        Email
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-[#F5ECE2] group-hover:text-[#F06F36]">
                        {BRAND.contact.email}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#F5ECE2]/40 group-hover:text-[#F06F36]" />
                  </a>

                  <a
                    href={BRAND.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="OPEN"
                    className="group flex items-center gap-4 rounded-2xl border border-[#F5ECE2]/10 bg-[#111111]/85 p-4 transition-all hover:border-[#F06F36]/55"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F06F36] text-[#070707]">
                      <Instagram className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#F5ECE2]/48">
                        Instagram
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-[#F5ECE2] group-hover:text-[#F06F36]">
                        {BRAND.contact.instagramHandle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#F5ECE2]/40 group-hover:text-[#F06F36]" />
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-[#F5ECE2]/10 pt-5">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F06F36]">
                  {BRAND.founder.name}
                </p>
                <p className="mt-1 text-xs text-[#F5ECE2]/55">
                  {BRAND.founder.role} · {BRAND.contact.location}
                </p>
              </div>
            </div>

            {/* Right Interactive Booking Form */}
            <div className="min-w-0 p-5 sm:p-10 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F06F36]/45 bg-[#F06F36]/15 text-[#F06F36]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-[#F5ECE2]">
                    Brief Ready, {name}.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#F5ECE2]/68">
                    Tap below to send straight to{' '}
                    <span className="font-semibold text-[#F5ECE2]">
                      {BRAND.founder.name}
                    </span>{' '}
                    on WhatsApp or Email.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F06F36] px-6 py-3.5 text-sm font-bold text-[#070707] hover:bg-[#F5ECE2]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={`${BRAND.contact.emailHref}?subject=${encodeURIComponent(
                        `SOCIOMAD Inquiry — ${interest}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nBrand: ${brandName}\nContact: ${contact}\nInterest: ${interest}\n\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#F5ECE2]/20 bg-[#141414] px-6 py-3.5 text-sm font-semibold text-[#F5ECE2] hover:border-[#F06F36]"
                    >
                      <Mail className="h-4 w-4 text-[#F06F36]" />
                      Open Email Draft
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs font-medium text-[#F5ECE2]/55 underline underline-offset-4 hover:text-[#F06F36]"
                  >
                    Edit inquiry details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-[#F5ECE2]">
                      Tell Us About Your Brand
                    </h3>
                    <p className="mt-1 text-xs text-[#F5ECE2]/56">
                      Share a quick overview — no long forms, no pressure.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-[#F5ECE2]/78">
                        Your Name *
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Arjun / Ananya"
                        className="w-full rounded-xl border border-[#F5ECE2]/12 bg-[#121212] px-4 py-3 text-sm text-[#F5ECE2] placeholder-[#F5ECE2]/32 outline-none transition-colors focus:border-[#F06F36]"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-[#F5ECE2]/78">
                        Brand / Instagram Handle
                      </span>
                      <input
                        type="text"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        placeholder="@yourbrand"
                        className="w-full rounded-xl border border-[#F5ECE2]/12 bg-[#121212] px-4 py-3 text-sm text-[#F5ECE2] placeholder-[#F5ECE2]/32 outline-none transition-colors focus:border-[#F06F36]"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-[#F5ECE2]/78">
                        Email or WhatsApp *
                      </span>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="you@brand.com or +91..."
                        className="w-full rounded-xl border border-[#F5ECE2]/12 bg-[#121212] px-4 py-3 text-sm text-[#F5ECE2] placeholder-[#F5ECE2]/32 outline-none transition-colors focus:border-[#F06F36]"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-[#F5ECE2]/78">
                        What Do You Need?
                      </span>
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full rounded-xl border border-[#F5ECE2]/12 bg-[#121212] px-4 py-3 text-sm text-[#F5ECE2] outline-none transition-colors focus:border-[#F06F36]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#111111]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-[#F5ECE2]/78">
                      Your Goal (Optional)
                    </span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="More qualified leads, stronger Reels reach, a complete brand launch, or better Meta ad ROAS..."
                      className="w-full resize-none rounded-xl border border-[#F5ECE2]/12 bg-[#121212] px-4 py-3 text-sm text-[#F5ECE2] placeholder-[#F5ECE2]/32 outline-none transition-colors focus:border-[#F06F36]"
                    />
                  </label>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      data-cursor="SEND"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F06F36] px-6 py-3.5 text-sm font-bold text-[#070707] transition-all hover:bg-[#F5ECE2] hover:shadow-[0_12px_30px_-10px_rgba(240,111,54,0.8)]"
                    >
                      <Send className="h-4 w-4" />
                      Book Free Audit
                    </button>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="CHAT"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F5ECE2]/18 bg-[#141414] px-6 py-3.5 text-sm font-semibold text-[#F5ECE2] transition-all hover:border-[#F06F36]/70 hover:bg-[#F06F36]/12"
                    >
                      <MessageCircle className="h-4 w-4 text-[#F06F36]" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
