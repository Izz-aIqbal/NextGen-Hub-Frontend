import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Card } from '../components/ui'
import Button from '../components/Button'
import { journeyStages, usps } from '../lib/data'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] } }),
}

export default function JourneyPage() {
  return (
    <div className="container-max px-4 md:px-12 py-20 md:py-28">
      <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-xl">
        <span className="text-[12px] uppercase tracking-[0.18em] text-primary font-medium">The journey</span>
        <h1 className="mt-3 text-[32px] md:text-[42px] font-semibold tracking-tight leading-tight">
          Four years. Four stages. One thread.
        </h1>
        <p className="mt-4 text-on-surface-variant text-[15px] leading-7">
          Every feature in NextGen Hub maps to where a student actually is in their degree —
          not a generic feed of jobs they're not ready for yet.
        </p>
      </motion.div>

      <div className="mt-16 flex flex-col gap-6">
        {journeyStages.map((s, i) => (
          <motion.div key={s.stage} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} custom={i} variants={fadeUp}>
            <Card className="p-7 md:p-8 grid md:grid-cols-[80px,1fr] gap-6 items-start">
              <div className="h-16 w-16 rounded-full bg-surface-container-high border border-brand-border flex items-center justify-center">
                <span className="text-primary font-semibold">{`S${i + 1}`}</span>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-[0.1em] text-primary font-medium">{s.years}</p>
                <p className="mt-1 text-[19px] font-semibold text-on-surface">{s.stage}</p>
                <p className="mt-2 text-[14px] text-on-surface-variant leading-6 max-w-lg">{s.desc}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="mt-20 max-w-xl">
        <h2 className="text-[24px] font-semibold tracking-tight">Powered by three ideas nobody else has built</h2>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {usps.map((u, i) => (
          <motion.div key={u.title} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} custom={i} variants={fadeUp}>
            <Card className="p-6 h-full">
              <p className="font-semibold text-[15px] text-on-surface">{u.title}</p>
              <p className="mt-2 text-[13px] text-on-surface-variant leading-6">{u.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link to="/signup">
          <Button size="lg">
            Start your journey <ArrowRight size={16} />
          </Button>
        </Link>
      </div>
    </div>
  )
}
