import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Flame, Target, Users, TrendingUp } from 'lucide-react'
import { Card, Pill, ProgressBar, Divider } from '../components/ui'
import Button from '../components/Button'
import { jobs, skillGaps, currentUser, journeyStages } from '../lib/data'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] } }),
}

export default function Dashboard() {
  const topMatches = [...jobs].sort((a, b) => b.match - a.match).slice(0, 3)

  return (
    <div className="max-w-5xl">
      <motion.div initial="hidden" animate="show" variants={fadeUp}>
        <p className="text-[13px] text-on-surface-variant">{currentUser.year}</p>
        <h1 className="text-[26px] md:text-[30px] font-semibold tracking-tight mt-1">
          Welcome back, {currentUser.name.split(' ')[0]}.
        </h1>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-4 mt-7">
        <StatCard icon={Target} label="Match quality" value="92%" hint="Your top job match this week" delay={0} />
        <StatCard icon={Flame} label="Skill streak" value="12 days" hint="Keep the Thinking Neuron growing" delay={1} />
        <StatCard icon={Users} label="Recruiter views" value="3" hint="In the last 7 days" delay={2} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <motion.div initial="hidden" animate="show" variants={fadeUp} custom={3} className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-[16px]">Top matches for you</p>
              <Link to="/app/jobs" className="text-[13px] text-primary hover:text-secondary flex items-center gap-1">
                See all <ArrowRight size={14} />
              </Link>
            </div>
            <div className="mt-5 flex flex-col divide-y divide-brand-border/60">
              {topMatches.map((j) => (
                <Link key={j.id} to={`/app/jobs/${j.id}`} className="py-4 flex items-center justify-between gap-4 group">
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-medium text-on-surface group-hover:text-primary transition-colors truncate">
                      {j.role}
                    </p>
                    <p className="text-[12.5px] text-on-surface-variant mt-0.5">
                      {j.company} · {j.location}
                    </p>
                  </div>
                  <Pill tone={j.match >= 80 ? 'primary' : j.match >= 60 ? 'warn' : 'neutral'}>{j.match}% match</Pill>
                </Link>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div initial="hidden" animate="show" variants={fadeUp} custom={4}>
          <Card className="p-6 h-full">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-[16px]">Skill snapshot</p>
              <TrendingUp size={16} className="text-primary" />
            </div>
            <div className="mt-5 flex flex-col gap-4">
              {skillGaps.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-[12.5px] mb-1.5">
                    <span className="text-on-surface-variant">{s.name}</span>
                    <span className="text-on-surface">{s.value}%</span>
                  </div>
                  <ProgressBar value={s.value} tone={s.value < 50 ? 'warn' : 'primary'} />
                </div>
              ))}
            </div>
            <Link to="/app/skills">
              <Button variant="ghost" size="sm" className="w-full mt-6">
                View full skill report
              </Button>
            </Link>
          </Card>
        </motion.div>
      </div>

      <motion.div initial="hidden" animate="show" variants={fadeUp} custom={5} className="mt-8">
        <Card className="p-6">
          <p className="font-semibold text-[16px]">Your journey</p>
          <p className="text-[13px] text-on-surface-variant mt-1">
            You're in Stage 2 — building the skills your target roles ask for.
          </p>
          <div className="mt-6 grid sm:grid-cols-4 gap-4">
            {journeyStages.map((s, i) => (
              <div key={s.stage} className="relative">
                <div
                  className={`h-2 rounded-full ${i <= 1 ? 'bg-primary-container' : 'bg-surface-container-high'}`}
                />
                <p className={`mt-3 text-[13px] font-medium ${i === 1 ? 'text-primary' : 'text-on-surface'}`}>
                  {s.stage}
                </p>
                <p className="text-[11.5px] text-on-surface-variant mt-0.5">{s.years}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, hint, delay }) {
  return (
    <motion.div initial="hidden" animate="show" variants={fadeUp} custom={delay}>
      <Card className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-[12.5px] text-on-surface-variant">{label}</span>
          <div className="h-8 w-8 rounded-md bg-primary-container/15 flex items-center justify-center">
            <Icon size={15} className="text-primary" />
          </div>
        </div>
        <p className="mt-3 text-[26px] font-semibold tracking-tight text-on-surface">{value}</p>
        <p className="text-[11.5px] text-on-surface-variant mt-1">{hint}</p>
      </Card>
    </motion.div>
  )
}
