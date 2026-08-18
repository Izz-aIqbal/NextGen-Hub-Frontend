import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Clock, Calendar, ExternalLink, Bookmark } from 'lucide-react'
import { Card, Pill, Divider, ProgressBar } from '../components/ui'
import Button from '../components/Button'
import { jobs } from '../lib/data'

export default function JobDetail() {
  const { id } = useParams()
  const job = jobs.find((j) => j.id === id) ?? jobs[0]

  return (
    <div className="max-w-3xl">
      <Link to="/app/jobs" className="inline-flex items-center gap-1.5 text-[13px] text-on-surface-variant hover:text-on-surface">
        <ArrowLeft size={15} /> Opportunity Radar
      </Link>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-5">
        <Card className="p-7">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-lg bg-gradient-to-br from-primary-container/30 to-secondary-container/30 flex items-center justify-center text-[16px] font-semibold text-primary shrink-0">
                {job.company.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 className="text-[22px] font-semibold tracking-tight text-on-surface">{job.role}</h1>
                <p className="text-[14px] text-on-surface-variant mt-1">{job.company}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-[12.5px] text-on-surface-variant">
                  <span className="flex items-center gap-1"><MapPin size={13} /> {job.location}</span>
                  <span className="flex items-center gap-1"><Clock size={13} /> Posted {job.postedAgo}</span>
                  <span className="flex items-center gap-1"><Calendar size={13} /> Apply by {job.deadline}</span>
                </div>
              </div>
            </div>
            <Pill tone={job.match >= 80 ? 'primary' : job.match >= 60 ? 'warn' : 'neutral'} className="self-start">
              {job.match}% match
            </Pill>
          </div>

          <Divider className="my-6" />

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-[13px] font-semibold text-on-surface mb-3">Skill match</p>
              <ProgressBar value={job.match} />
              <p className="text-[12px] text-on-surface-variant mt-2">
                Based on your Thinking Neuron skill profile vs. this role's requirements.
              </p>
            </div>
            <div>
              <p className="text-[13px] font-semibold text-on-surface mb-3">Skills to close before applying</p>
              <div className="flex flex-wrap gap-2">
                {job.missing.map((m) => (
                  <Pill key={m} tone="warn">{m}</Pill>
                ))}
              </div>
            </div>
          </div>

          <Divider className="my-6" />

          <p className="text-[13px] font-semibold text-on-surface mb-2">Where this sits in your journey</p>
          <p className="text-[13.5px] text-on-surface-variant leading-6">
            This role is tracked under <span className="text-on-surface font-medium">{job.stage}</span>. NextGen Hub
            will surface company-specific prep — OA simulator, mock interviews, and referral paths — as your
            deadline approaches.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Button size="lg" className="flex-1">
              Apply via NextGen Hub <ExternalLink size={15} />
            </Button>
            <Button variant="ghost" size="lg">
              <Bookmark size={15} /> Save
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
