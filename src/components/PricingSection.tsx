import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PRICING_PLANS } from '../data/sociomad';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
            Pricing
          </span>
          <h2 className="mt-5 text-[clamp(2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F5ECE2]">
            Simple, Transparent{' '}
            <span className="text-brand-gradient">Investment.</span>
          </h2>
          <p className="mt-3 text-sm font-medium text-[#F5ECE2]/62 sm:text-base">
            Clear scope. Zero hidden agency fees.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`relative flex flex-col justify-between overflow-hidden rounded-[1.85rem] border p-7 sm:p-9 ${
                plan.featured
                  ? 'border-[#F06F36]/55 bg-gradient-to-b from-[#170F0B] via-[#0F0D0C] to-[#0A0A0A] shadow-[0_26px_70px_-28px_rgba(240,111,54,0.45),inset_0_1px_0_rgba(240,111,54,0.6)]'
                  : 'border-[#F5ECE2]/12 bg-[#0D0D0D]'
              }`}
            >
              {plan.featured && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#F06F36]/24 blur-3xl"
                />
              )}

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-[#F5ECE2]">{plan.name}</h3>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                      plan.featured
                        ? 'border border-[#F06F36]/40 bg-[#F06F36]/14 text-[#F5ECE2]'
                        : 'border border-[#F5ECE2]/12 bg-[#161616] text-[#F5ECE2]/72'
                    }`}
                  >
                    {plan.featured && (
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#F06F36]" />
                    )}
                    {plan.badge}
                  </span>
                </div>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="tabular-nums text-4xl font-extrabold tracking-[-0.03em] text-[#F5ECE2] sm:text-5xl">
                    {plan.price}
                  </span>
                  <span className="text-sm font-medium text-[#F5ECE2]/55">
                    {plan.cadence}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#F5ECE2]/66">
                  {plan.description}
                </p>

                <button
                  type="button"
                  data-cursor="BOOK"
                  onClick={() => onSelectPlan(plan.name)}
                  className={`mt-7 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all ${
                    plan.featured
                      ? 'bg-[#F06F36] text-[#070707] hover:bg-[#F5ECE2] hover:shadow-[0_12px_30px_-10px_rgba(240,111,54,0.8)]'
                      : 'border border-[#F5ECE2]/20 bg-[#151515] text-[#F5ECE2] hover:border-[#F06F36] hover:bg-[#F06F36]/14'
                  }`}
                >
                  {plan.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <div className="my-7 h-px bg-[#F5ECE2]/[0.09]" />

                <ul className="space-y-3.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[#F5ECE2]/78"
                    >
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#F06F36]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#F5ECE2]/48">
          Sample starting rates — customize packages anytime in{' '}
          <code className="text-[#F06F36]">src/data/sociomad.ts</code>. Paid ad spend is billed directly to your ad account.
        </p>
      </div>
    </section>
  );
}
