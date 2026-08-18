import { motion } from 'framer-motion'
import NeuronCanvas from '../components/NeuronCanvas'
import { Card, Pill } from '../components/ui'
import { neuronNodes } from '../lib/data'

export default function SkillTree() {
  return (
    <div>
      <h1 className="text-[26px] md:text-[30px] font-semibold tracking-tight">Thinking Neuron</h1>
      <p className="text-[13.5px] text-on-surface-variant mt-1 max-w-lg">
        A live, passively-mined map of your skills. Node size and glow reflect mastery — pulled
        from your GitHub activity, project grades, and course history, not manual entry.
      </p>

      <div className="grid lg:grid-cols-[1fr,280px] gap-6 mt-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-lg overflow-hidden border border-brand-border bg-surface-container-lowest h-[420px] md:h-[560px]"
        >
          <NeuronCanvas className="absolute inset-0" />
          <div className="absolute bottom-4 left-4 glass rounded-md px-3 py-2 text-[11.5px] text-on-surface-variant">
            Drag to look around — updates live as you build.
          </div>
        </motion.div>

        <Card className="p-5 h-fit">
          <p className="font-semibold text-[14px] text-on-surface">Tracked nodes</p>
          <div className="flex flex-col gap-3 mt-4 max-h-[460px] overflow-y-auto pr-1">
            {[...neuronNodes]
              .sort((a, b) => b.mastery - a.mastery)
              .map((n) => (
                <div key={n.id} className="flex items-center justify-between gap-2">
                  <span className="text-[13px] text-on-surface-variant">{n.label}</span>
                  <Pill tone={n.mastery > 0.65 ? 'primary' : n.mastery > 0.4 ? 'warn' : 'neutral'}>
                    {Math.round(n.mastery * 100)}%
                  </Pill>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
