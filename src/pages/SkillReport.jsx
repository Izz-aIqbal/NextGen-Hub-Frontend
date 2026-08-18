import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, GraduationCap, Database, ArrowRight, UserSearch } from 'lucide-react'
import { Card, ProgressBar } from '../components/ui'
import Button from '../components/Button'
import { skillGaps, skillsToLearn } from '../lib/data'

const icons = { 'Prompt Engineering': GraduationCap, 'Vector Databases': Database }

export default function SkillReport() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-primary" />
        <span className="text-[12.5px] uppercase tracking-[0.14em] text-primary font-medium">AI-generated</span>
      </div>
      <h1 className="text-[26px] md:text-[30px] font-semibold tracking-tight mt-2">Your Skill Gaps</h1>
      <p className="text-[13.5px] text-on-surface-variant mt-1">AI-generated analysis based on your dream roles.</p>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card className="p-6 mt-6">
          <div className="flex flex-col gap-6">
            {skillGaps.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-[13.5px] mb-2">
                  <span className="text-on-surface font-medium">{s.name}</span>
                  <span className="text-on-surface-variant">{s.value}%</span>
                </div>
                <ProgressBar value={s.value} tone={s.value < 50 ? 'warn' : 'primary'} />
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <h2 className="text-[17px] font-semibold mt-9">Skills to Learn</h2>
      <div className="flex flex-col gap-3 mt-4">
        {skillsToLearn.map((s, i) => {
          const Icon = icons[s.name] ?? GraduationCap
          return (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Card className="p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-md bg-primary-container/15 flex items-center justify-center shrink-0">
                  <Icon size={19} className="text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-[14.5px] font-medium text-on-surface">{s.name}</p>
                  <p className="text-[12.5px] text-on-surface-variant mt-0.5">{s.note}</p>
                  <button className="text-[12.5px] text-primary hover:text-secondary mt-1.5 inline-flex items-center gap-1">
                    View resources <ArrowRight size={12} />
                  </button>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-8 rounded-lg border border-dashed border-brand-border p-10 flex flex-col items-center text-center">
        <div className="h-14 w-14 rounded-full bg-surface-container-high flex items-center justify-center">
          <UserSearch size={22} className="text-on-surface-variant" />
        </div>
        <p className="mt-5 text-[14px] text-on-surface-variant max-w-xs leading-6">
          Complete your profile and upload a resume to unlock your full skill report
        </p>
        <Link to="/app/profile" className="mt-5">
          <Button>Go to Profile</Button>
        </Link>
      </div>
    </div>
  )
}
