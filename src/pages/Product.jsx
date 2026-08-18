import { motion } from 'framer-motion'
import { Radar, GraduationCap, FileCheck2, MessagesSquare, Users2, Building2 } from 'lucide-react'
import { Card } from '../components/ui'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] } }),
}

const features = [
  {
    icon: Radar,
    title: 'Opportunity Discovery',
    desc: 'A semantic scraper watches 50+ target company career pages and campus drives, and turns them into a personalized timeline of what to prioritize next.',
  },
  {
    icon: GraduationCap,
    title: 'Skill Development',
    desc: 'Company-specific learning paths, predictive skill-gap analysis, and the Thinking Neuron graph — a live, gamified map of what you actually know.',
  },
  {
    icon: FileCheck2,
    title: 'Application Management',
    desc: 'ATS-optimized resume generation, an application tracker with company checklists, and a referral system into the alumni network.',
  },
  {
    icon: MessagesSquare,
    title: 'Interview Preparation',
    desc: 'Company-specific practice — Google Docs coding rounds, Amazon Leadership Principles, Microsoft system design — plus AI mock interviews with real feedback.',
  },
  {
    icon: Users2,
    title: 'Community & Bounties',
    desc: 'Peer-to-peer challenge solving with a reputation system, and micro-equity bounties that turn contributors into real stakeholders.',
  },
  {
    icon: Building2,
    title: 'University & Employer Tools',
    desc: 'A cohort dashboard for placement offices and a talent-search portal for recruiters — verified skills, not self-reported ones.',
  },
]

export default function Product() {
  return (
    <div className="container-max px-4 md:px-12 py-20 md:py-28">
      <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-xl">
        <span className="text-[12px] uppercase tracking-[0.18em] text-primary font-medium">Product</span>
        <h1 className="mt-3 text-[32px] md:text-[42px] font-semibold tracking-tight leading-tight">
          Everything a student needs, nothing they have to chase down.
        </h1>
        <p className="mt-4 text-on-surface-variant text-[15px] leading-7">
          NextGen Hub bundles discovery, skill-building, applications, and interview prep into one
          product — so students stop juggling six tabs to manage one career.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
        {features.map((f, i) => (
          <motion.div key={f.title} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} custom={i} variants={fadeUp}>
            <Card hover className="p-7 h-full">
              <div className="h-11 w-11 rounded-md bg-primary-container/15 flex items-center justify-center">
                <f.icon size={20} className="text-primary" />
              </div>
              <p className="mt-5 font-semibold text-[16px] text-on-surface">{f.title}</p>
              <p className="mt-2.5 text-[13.5px] text-on-surface-variant leading-6">{f.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
