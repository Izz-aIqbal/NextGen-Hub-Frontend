import { useState } from 'react'
import { motion } from 'framer-motion'
import { UploadCloud, FolderGit2, Sparkles, Plus } from 'lucide-react'
import { Card, Pill, Divider } from '../components/ui'
import Button from '../components/Button'
import Field from '../components/Field'
import { currentUser } from '../lib/data'

const skills = ['React', 'Node.js', 'Python', 'TypeScript', 'MongoDB', 'AWS']

export default function Profile() {
  const [dragOver, setDragOver] = useState(false)

  return (
    <div className="max-w-3xl">
      <h1 className="text-[26px] md:text-[30px] font-semibold tracking-tight">Your profile</h1>
      <p className="text-[13.5px] text-on-surface-variant mt-1">
        The more this reflects reality, the sharper your matches and skill report get.
      </p>

      <div className="grid md:grid-cols-[auto,1fr] gap-6 mt-7 items-start">
        <Card className="p-6 flex flex-col items-center text-center w-full md:w-64">
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary-container to-secondary-container flex items-center justify-center text-[22px] font-semibold text-[#faf2ff]">
            SL
          </div>
          <p className="mt-4 font-semibold text-[15px] text-on-surface">{currentUser.name}</p>
          <p className="text-[12.5px] text-on-surface-variant mt-0.5">{currentUser.year}</p>
          <div className="flex flex-wrap gap-1.5 justify-center mt-3">
            {currentUser.targetRoles.map((r) => (
              <Pill key={r} tone="secondary">{r}</Pill>
            ))}
          </div>
          <Divider className="my-5" />
          <a href="#" className="flex items-center gap-2 text-[13px] text-on-surface-variant hover:text-primary">
            <FolderGit2 size={14} /> {currentUser.github}
          </a>
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="p-6">
            <p className="font-semibold text-[15px] text-on-surface">Basic info</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <Field id="name" label="Full name" defaultValue={currentUser.name} />
              <Field id="email" label="University email" defaultValue={currentUser.email} type="email" />
              <Field id="year" label="Year" defaultValue={currentUser.year} />
              <Field id="github" label="GitHub link" defaultValue={currentUser.github} />
            </div>
            <Button size="sm" className="mt-5">Save changes</Button>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-primary" />
              <p className="font-semibold text-[15px] text-on-surface">Upload your resume</p>
            </div>
            <p className="text-[12.5px] text-on-surface-variant mt-1">
              Our AI parser extracts skills, projects, and education automatically.
            </p>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false) }}
              className={`mt-4 rounded-md border-2 border-dashed p-8 flex flex-col items-center text-center transition-colors ${
                dragOver ? 'border-primary-container bg-primary-container/10' : 'border-brand-border'
              }`}
            >
              <UploadCloud size={26} className={dragOver ? 'text-primary' : 'text-on-surface-variant'} />
              <p className="mt-3 text-[13.5px] text-on-surface-variant">
                Drag & drop your resume PDF here, or
              </p>
              <Button variant="ghost" size="sm" className="mt-3">
                Browse files
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-[15px] text-on-surface">Skills</p>
              <button className="text-[12.5px] text-primary hover:text-secondary flex items-center gap-1">
                <Plus size={13} /> Add skill
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {skills.map((s) => (
                <Pill key={s} tone="neutral">{s}</Pill>
              ))}
            </div>
            <p className="text-[11.5px] text-outline mt-4">
              Skills marked auto-detected are mined passively from your GitHub activity.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
