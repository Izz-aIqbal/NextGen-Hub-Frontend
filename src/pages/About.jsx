import { motion } from 'framer-motion'
import { Card } from '../components/ui'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] } }),
}

const values = [
  {
    title: 'Vision',
    desc: 'Empower engineering students to build exceptional CVs during their graduation years, and ultimately secure positions at leading technology firms — through a personalized, AI-driven career co-pilot.',
  },
  {
    title: 'Mission',
    desc: 'Transform passive job searching into a proactive, personalized, gamified career journey that bridges academic learning and industry requirements — so students are hire-ready by graduation.',
  },
]

export default function About() {
  return (
    <div className="container-max px-4 md:px-12 py-20 md:py-28">
      <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-xl">
        <span className="text-[12px] uppercase tracking-[0.18em] text-primary font-medium">About</span>
        <h1 className="mt-3 text-[32px] md:text-[42px] font-semibold tracking-tight leading-tight">
          Scale. Disrupt. Dominate.
        </h1>
        <p className="mt-4 text-on-surface-variant text-[15px] leading-7">
          NextGen Hub is not just another job board — it's the autonomous career co-pilot for the
          next generation of engineering talent, from Discovery through the offer.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 mt-14">
        {values.map((v, i) => (
          <motion.div key={v.title} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} custom={i} variants={fadeUp}>
            <Card className="p-7 h-full">
              <p className="font-semibold text-[16px] text-primary">{v.title}</p>
              <p className="mt-3 text-[14px] text-on-surface-variant leading-6">{v.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp} className="mt-14 max-w-2xl">
        <p className="text-[13.5px] text-on-surface-variant leading-7">
          The go-to-market starts in Pakistan — the deepest alumni and company dataset available
          domestically — before a single anchor international market, then broader expansion. It's
          a deliberately phased build, the same way the product itself is: one stage at a time,
          nothing skipped.
        </p>
      </motion.div>
    </div>
  )
}
