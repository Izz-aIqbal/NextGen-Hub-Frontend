import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, MapPin, Clock } from 'lucide-react'
import { Card, Pill } from '../components/ui'
import { jobs } from '../lib/data'

const stages = ['All', 'Discovery', 'Skill Building', 'Application & Screening', 'Interview & Offer']

export default function Jobs() {
  const [query, setQuery] = useState('')
  const [stage, setStage] = useState('All')

  const filtered = useMemo(() => {
    return jobs
      .filter((j) => (stage === 'All' ? true : j.stage === stage))
      .filter((j) => `${j.role} ${j.company}`.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => b.match - a.match)
  }, [query, stage])

  return (
    <div className="max-w-5xl">
      <h1 className="text-[26px] md:text-[30px] font-semibold tracking-tight">Opportunity Radar</h1>
      <p className="text-[13.5px] text-on-surface-variant mt-1">
        Real-time openings from 50+ target companies, ranked by your match %.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role or company…"
            className="w-full h-11 rounded-md bg-surface-container-lowest border border-brand-border pl-10 pr-3.5 text-[14px] placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <SlidersHorizontal size={15} className="text-on-surface-variant shrink-0" />
          {stages.map((s) => (
            <button
              key={s}
              onClick={() => setStage(s)}
              className={`shrink-0 px-3.5 h-9 rounded-full text-[12.5px] font-medium border transition-colors ${
                stage === s
                  ? 'bg-primary-container/15 border-primary-container text-primary'
                  : 'border-brand-border text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {filtered.map((j, i) => (
          <motion.div
            key={j.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
          >
            <Link to={`/app/jobs/${j.id}`}>
              <Card hover className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="h-11 w-11 rounded-md bg-gradient-to-br from-primary-container/30 to-secondary-container/30 flex items-center justify-center text-[13px] font-semibold text-primary shrink-0">
                  {j.company.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-medium text-on-surface">{j.role}</p>
                  <p className="text-[13px] text-on-surface-variant mt-0.5">{j.company}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[12px] text-on-surface-variant">
                    <span className="flex items-center gap-1"><MapPin size={12} /> {j.location}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {j.postedAgo}</span>
                    <Pill tone="neutral">{j.type}</Pill>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1">
                  <Pill tone={j.match >= 80 ? 'primary' : j.match >= 60 ? 'warn' : 'neutral'}>{j.match}% match</Pill>
                  <span className="text-[11.5px] text-on-surface-variant">Deadline {j.deadline}</span>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <div className="py-20 text-center text-on-surface-variant text-[14px]">
            No roles match that search yet. Try a different keyword or stage.
          </div>
        )}
      </div>
    </div>
  )
}
