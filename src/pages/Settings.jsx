import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Card, Divider } from '../components/ui'
import { currentUser } from '../lib/data'

function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`h-6 w-10 rounded-full transition-colors relative shrink-0 ${
        checked ? 'bg-primary-container' : 'bg-surface-container-high'
      }`}
    >
      <span
        className="absolute top-0.5 h-5 w-5 rounded-full bg-[#faf2ff] transition-transform"
        style={{ transform: checked ? 'translateX(18px)' : 'translateX(2px)' }}
      />
    </button>
  )
}

export default function Settings() {
  const [prefs, setPrefs] = useState({ jobMatches: true, digest: false, resumeTips: true })

  return (
    <div className="max-w-xl">
      <h1 className="text-[26px] md:text-[30px] font-semibold tracking-tight">Settings</h1>

      <p className="text-[11.5px] uppercase tracking-[0.14em] text-on-surface-variant mt-8 mb-3">Account</p>
      <Card className="p-0 overflow-hidden">
        <div className="p-5">
          <p className="text-[15px] font-medium text-on-surface">{currentUser.name}</p>
          <p className="text-[13px] text-on-surface-variant mt-0.5">{currentUser.email}</p>
        </div>
        <Divider />
        <Link to="/app/profile" className="flex items-center justify-between p-5 hover:bg-surface-container-high/60 transition-colors">
          <span className="text-[14px] text-on-surface">Edit Profile</span>
          <ChevronRight size={16} className="text-outline" />
        </Link>
      </Card>

      <p className="text-[11.5px] uppercase tracking-[0.14em] text-on-surface-variant mt-8 mb-3">Notifications</p>
      <Card className="p-0 overflow-hidden">
        <Row label="New job matches">
          <Toggle checked={prefs.jobMatches} onChange={(v) => setPrefs((p) => ({ ...p, jobMatches: v }))} />
        </Row>
        <Divider />
        <Row label="Weekly digest">
          <Toggle checked={prefs.digest} onChange={(v) => setPrefs((p) => ({ ...p, digest: v }))} />
        </Row>
        <Divider />
        <Row label="Resume tips">
          <Toggle checked={prefs.resumeTips} onChange={(v) => setPrefs((p) => ({ ...p, resumeTips: v }))} />
        </Row>
      </Card>

      <Card className="p-0 overflow-hidden mt-8">
        <button className="w-full text-left p-5 text-[14px] text-on-surface hover:bg-surface-container-high/60 transition-colors">
          Log out
        </button>
        <Divider />
        <button className="w-full text-left p-5 text-[14px] text-error hover:bg-error-container/10 transition-colors">
          Delete account
        </button>
      </Card>

      <p className="text-center text-[12px] text-outline mt-8">v1.0.0</p>
    </div>
  )
}

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between p-5">
      <span className="text-[14px] text-on-surface">{label}</span>
      {children}
    </div>
  )
}
