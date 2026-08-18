import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Card, Pill, Divider } from '../components/ui'
import Button from '../components/Button'
import { pricingTiers } from '../lib/data'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] } }),
}

export default function PricingPage() {
  return (
    <div className="container-max px-4 md:px-12 py-20 md:py-28">
      <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-xl mx-auto text-center">
        <span className="text-[12px] uppercase tracking-[0.18em] text-primary font-medium">Pricing</span>
        <h1 className="mt-3 text-[32px] md:text-[42px] font-semibold tracking-tight leading-tight">
          One subscription. Every stage.
        </h1>
        <p className="mt-4 text-on-surface-variant text-[15px] leading-7">
          No pay-per-application fees, no placement commissions. Just a recurring plan that scales
          with how seriously you're preparing.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 items-stretch mt-16 max-w-5xl mx-auto">
        {pricingTiers.map((tier, i) => (
          <motion.div key={tier.name} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} custom={i} variants={fadeUp}>
            <Card className={`p-8 h-full flex flex-col ${tier.featured ? 'border-primary-container glow-primary relative' : ''}`}>
              {tier.featured && (
                <Pill tone="primary" className="absolute -top-3 left-8">Most popular</Pill>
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

      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }} variants={fadeUp} className="max-w-2xl mx-auto mt-16 text-center">
        <p className="text-[13.5px] text-on-surface-variant leading-6">
          Universities: Enterprise licensing includes cohort analytics, a placement dashboard, and
          white-labeling — built for placement offices trying to move past 40–50% placement rates.
        </p>
      </motion.div>
    </div>
  )
}
