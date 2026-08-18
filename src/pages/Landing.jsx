import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Radar, GitBranch, Sparkles, Coins, Check } from 'lucide-react'
import NeuronCanvas from '../components/NeuronCanvas'
import Button from '../components/Button'
import { Card, Pill, SectionEyebrow, Divider } from '../components/ui'
import { journeyStages, usps, competitors, pricingTiers, companies } from '../lib/data'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Landing() {
  return (
    <div>
      <Hero />
      <LogoStrip />
      <Problem />
      <Journey />
      <Usps />
      <Positioning />
      <Pricing />
      <FinalCta />
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-violet-deep/40 via-background to-background" />
        <NeuronCanvas className="absolute inset-0 opacity-90" />
      </div>

      <div className="container-max px-4 md:px-12 pt-20 md:pt-28 pb-24 md:pb-32 relative">
        <motion.div initial="hidden" animate="show" variants={fadeUp} custom={0} className="max-w-3xl">
          <Pill tone="primary" className="mb-6">
            <Sparkles size={13} /> The Autonomous Career Co-Pilot
          </Pill>
          <h1 className="text-[40px] leading-[46px] md:text-[64px] md:leading-[68px] font-bold tracking-[-0.02em] text-on-surface">
            From <span className="text-gradient">campus</span> to Google.
            <br />
            Built for one journey.
          </h1>
          <p className="mt-6 text-[17px] md:text-[19px] leading-7 text-on-surface-variant max-w-xl">
            NextGen Hub is the AI career co-pilot that turns four years of scattered job-hunting
            into one guided path — discovery, skill-building, applications, and interview prep,
            all in a single subscription.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link to="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Start free <ArrowRight size={17} />
              </Button>
            </Link>
            <Link to="/journey">
              <Button variant="ghost" size="lg" className="w-full sm:w-auto">
                See how it works
              </Button>
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4">
            <Stat value="75%" label="of resumes rejected before a human sees them" />
            <Stat value="50+" label="top companies tracked in real time" />
            <Stat value="4×–6×" label="higher interview odds with a referral" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Stat({ value, label }) {
  return (
    <div className="max-w-[180px]">
      <p className="text-[22px] font-semibold text-primary tracking-tight">{value}</p>
      <p className="text-[12px] text-on-surface-variant leading-4 mt-1">{label}</p>
    </div>
  )
}

function LogoStrip() {
  return (
    <section className="border-y border-brand-border/60 bg-surface-container-lowest/40">
      <div className="container-max px-4 md:px-12 py-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
        <span className="text-[12px] text-on-surface-variant uppercase tracking-[0.14em] mr-4">
          Companies students are preparing for
        </span>
        {companies.map((c) => (
          <span key={c.name} className="text-[14px] font-medium text-on-surface-variant/80">
            {c.name}
          </span>
        ))}
      </div>
    </section>
  )
}

function Problem() {
  const rows = [
    ['ATS Black Box', '75% of resumes are rejected before reaching a human'],
    ['Information Fragmentation', 'Opportunities scattered across dozens of platforms'],
    ['Alert Fatigue', 'Generic notifications overwhelm students; deadlines get missed'],
    ['Timeline Mismatch', 'Top companies open in Aug–Sept; students start preparing too late'],
  ]
  return (
    <section className="container-max px-4 md:px-12 py-24 md:py-28">
      <div className="grid md:grid-cols-2 gap-14">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp}>
          <SectionEyebrow>The problem</SectionEyebrow>
          <h2 className="mt-3 text-[30px] md:text-[38px] font-semibold tracking-tight leading-tight">
            The entry-level market is fundamentally broken.
          </h2>
          <p className="mt-4 text-on-surface-variant leading-7 text-[15px] max-w-md">
            Only 40–50% of CS students got placed last cycle. Not because they lack talent —
            because nobody hands them a map of what to build, when to apply, and how the
            screen actually works.
          </p>
        </motion.div>
        <div className="flex flex-col gap-3">
          {rows.map(([title, desc], i) => (
            <motion.div
              key={title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              custom={i}
              variants={fadeUp}
            >
              <Card className="p-5">
                <p className="font-medium text-[15px] text-on-surface">{title}</p>
                <p className="text-[13px] text-on-surface-variant mt-1 leading-5">{desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey" className="container-max px-4 md:px-12 py-24 md:py-28">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="max-w-xl mb-14">
        <SectionEyebrow>The 4-stage journey</SectionEyebrow>
        <h2 className="mt-3 text-[30px] md:text-[38px] font-semibold tracking-tight leading-tight">
          One path, four years, zero guesswork.
        </h2>
      </motion.div>

      <div className="relative">
        <div className="hidden md:block absolute left-0 right-0 top-[34px] h-px bg-brand-border" />
        <div className="grid md:grid-cols-4 gap-8 md:gap-6">
          {journeyStages.map((s, i) => (
            <motion.div
              key={s.stage}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              custom={i}
              variants={fadeUp}
              className="relative"
            >
              <div className="h-[68px] w-[68px] rounded-full bg-surface-container-high border border-brand-border flex items-center justify-center relative z-10">
                <span className="text-primary font-semibold text-[15px]">{`S${i + 1}`}</span>
              </div>
              <p className="mt-5 text-[12px] uppercase tracking-[0.1em] text-primary font-medium">{s.years}</p>
              <p className="mt-1 text-[17px] font-semibold text-on-surface">{s.stage}</p>
              <p className="mt-2 text-[13px] text-on-surface-variant leading-5">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const uspIcons = [Radar, GitBranch, Coins]

function Usps() {
  return (
    <section className="bg-surface-container-lowest/40 border-y border-brand-border/60">
      <div className="container-max px-4 md:px-12 py-24 md:py-28">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="max-w-xl mb-14">
          <SectionEyebrow>What makes it different</SectionEyebrow>
          <h2 className="mt-3 text-[30px] md:text-[38px] font-semibold tracking-tight leading-tight">
            Three ideas no other platform has.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {usps.map((u, i) => {
            const Icon = uspIcons[i]
            return (
              <motion.div key={u.title} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} custom={i} variants={fadeUp}>
                <Card hover className="p-7 h-full">
                  <div className="h-11 w-11 rounded-md bg-primary-container/15 flex items-center justify-center">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <p className="mt-5 font-semibold text-[16px] text-on-surface leading-6">{u.title}</p>
                  <p className="mt-2.5 text-[13.5px] text-on-surface-variant leading-6">{u.desc}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Positioning() {
  const maxCoverage = 10
  const maxPersonalization = 10
  return (
    <section className="container-max px-4 md:px-12 py-24 md:py-28">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="max-w-xl mb-14">
        <SectionEyebrow>Competitive positioning</SectionEyebrow>
        <h2 className="mt-3 text-[30px] md:text-[38px] font-semibold tracking-tight leading-tight">
          Everyone else monetizes one moment. We cover the whole journey.
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-5 gap-3">
        {competitors.map((c, i) => (
          <motion.div
            key={c.name}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            custom={i}
            variants={fadeUp}
          >
            <Card
              className={`p-5 h-full flex flex-col ${c.highlight ? 'border-primary-container glow-primary' : ''}`}
            >
              <p className={`font-semibold text-[15px] ${c.highlight ? 'text-primary' : 'text-on-surface'}`}>
                {c.name}
              </p>
              <div className="mt-4 space-y-3">
                <MiniMeter label="Journey coverage" value={c.coverage} max={maxCoverage} highlight={c.highlight} />
                <MiniMeter label="Personalization" value={c.personalization} max={maxPersonalization} highlight={c.highlight} />
              </div>
              <p className="mt-4 text-[12px] text-on-surface-variant leading-4">{c.note}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function MiniMeter({ label, value, max, highlight }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] text-on-surface-variant mb-1">
        <span>{label}</span>
        <span>{value.toFixed(1)}</span>
      </div>
      <div className="h-1 w-full rounded-full bg-surface-container-high overflow-hidden">
        <div
          className={`h-full rounded-full ${highlight ? 'bg-primary' : 'bg-outline'}`}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
    </div>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="bg-surface-container-lowest/40 border-y border-brand-border/60">
      <div className="container-max px-4 md:px-12 py-24 md:py-28">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="max-w-xl mb-14">
          <SectionEyebrow>Pricing</SectionEyebrow>
          <h2 className="mt-3 text-[30px] md:text-[38px] font-semibold tracking-tight leading-tight">
            One subscription. No pay-per-application fees.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {pricingTiers.map((tier, i) => (
            <motion.div key={tier.name} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} custom={i} variants={fadeUp}>
              <Card
                className={`p-8 h-full flex flex-col ${
                  tier.featured ? 'border-primary-container glow-primary relative' : ''
                }`}
              >
                {tier.featured && (
                  <Pill tone="primary" className="absolute -top-3 left-8">
                    Most popular
                  </Pill>
                )}
                <p className="font-semibold text-[17px] text-on-surface">{tier.name}</p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-[34px] font-bold tracking-tight text-on-surface">{tier.price}</span>
                  <span className="text-[13px] text-on-surface-variant">{tier.cadence}</span>
                </div>
                <p className="mt-2 text-[12.5px] text-on-surface-variant">{tier.audience}</p>
                <Divider className="my-6" />
                <ul className="flex flex-col gap-3 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13.5px] text-on-surface-variant leading-5">
                      <Check size={15} className="text-primary shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/signup" className="mt-7">
                  <Button variant={tier.featured ? 'primary' : 'ghost'} className="w-full">
                    {tier.name === 'Enterprise' ? 'Talk to us' : 'Get started'}
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="container-max px-4 md:px-12 py-24 md:py-32 text-center">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }} variants={fadeUp}>
        <h2 className="text-[30px] md:text-[44px] font-semibold tracking-tight leading-tight max-w-2xl mx-auto">
          Your skill tree is already growing. <span className="text-gradient">Come see it.</span>
        </h2>
        <p className="mt-4 text-on-surface-variant text-[15px] max-w-md mx-auto">
          Free to start. No credit card. Upgrade to Pro when you're ready to move faster.
        </p>
        <Link to="/signup" className="inline-block mt-8">
          <Button size="lg">
            Create your free account <ArrowRight size={17} />
          </Button>
        </Link>
      </motion.div>
    </section>
  )
}
