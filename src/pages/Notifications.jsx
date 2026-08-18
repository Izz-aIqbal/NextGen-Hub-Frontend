import { motion } from 'framer-motion'
import { Target, FileText, GraduationCap, User, BellOff } from 'lucide-react'
import { Card, Divider } from '../components/ui'
import { notifications } from '../lib/data'

const icons = { target: Target, file: FileText, grad: GraduationCap, user: User }

export default function Notifications() {
  const unread = notifications.filter((n) => n.unread)
  const read = notifications.filter((n) => !n.unread)

  return (
    <div className="max-w-2xl">
      <h1 className="text-[26px] md:text-[30px] font-semibold tracking-tight">Notifications</h1>

      <div className="mt-6 flex flex-col gap-3">
        {unread.map((n, i) => {
          const Icon = icons[n.icon]
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-start gap-3"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary mt-4 shrink-0" />
              <Card className="p-4 flex-1 flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-md bg-primary-container/15 flex items-center justify-center shrink-0">
                  <Icon size={17} className="text-primary" />
                </div>
                <div>
                  <p className="text-[14px] text-on-surface leading-5">{n.title}</p>
                  <p className="text-[12px] text-on-surface-variant mt-1">{n.time}</p>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {read.length > 0 && (
        <>
          <Divider className="my-6" />
          <div className="flex flex-col gap-1">
            {read.map((n) => {
              const Icon = icons[n.icon]
              return (
                <div key={n.id} className="flex items-center gap-3.5 py-3">
                  <div className="h-10 w-10 rounded-md bg-surface-container-high flex items-center justify-center shrink-0">
                    <Icon size={17} className="text-on-surface-variant" />
                  </div>
                  <div>
                    <p className="text-[14px] text-on-surface-variant leading-5">{n.title}</p>
                    <p className="text-[12px] text-outline mt-1">{n.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}

      <div className="mt-10 flex flex-col items-center text-center py-10">
        <BellOff size={26} className="text-outline" />
        <p className="mt-4 text-[14px] text-on-surface-variant">You're all caught up</p>
        <p className="text-[12.5px] text-outline mt-1">Check back later for new updates</p>
      </div>
    </div>
  )
}
