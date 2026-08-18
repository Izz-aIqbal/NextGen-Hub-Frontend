import { Link, NavLink } from 'react-router-dom'
import { Compass, LayoutGrid, User, Settings, Bell } from 'lucide-react'
import Logo from './Logo'
import { notifications } from '../lib/data'

const tabs = [
  { to: '/app/jobs', label: 'Browse', icon: Compass },
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/app/profile', label: 'Profile', icon: User },
  { to: '/app/settings', label: 'Settings', icon: Settings },
]

export function AppTopBar() {
  const unread = notifications.filter((n) => n.unread).length
  return (
    <header className="sticky top-0 z-40 glass">
      <div className="container-max flex items-center justify-between px-4 md:px-8 h-16">
        <Link to="/app/dashboard">
          <Logo size={28} />
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/app/notifications" className="relative p-2 rounded-full hover:bg-surface-container-high transition-colors">
            <Bell size={20} className="text-on-surface-variant" />
            {unread > 0 && (
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary-container" />
            )}
          </Link>
          <Link to="/app/profile">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary-container to-secondary-container flex items-center justify-center text-[13px] font-semibold text-[#faf2ff]">
              SL
            </div>
          </Link>
        </div>
      </div>
    </header>
  )
}

export function AppBottomTabs() {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 md:hidden">
      <div className="glass mx-3 mb-3 rounded-xl px-2 py-2 flex items-center justify-between">
        {tabs.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-1 py-2 rounded-lg text-[11px] font-medium transition-colors ${
                isActive
                  ? 'bg-primary-container/90 text-[#faf2ff]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export function AppSidebar() {
  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 border-r border-brand-border/70 min-h-[calc(100vh-4rem)] px-4 py-6 gap-1">
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3.5 py-2.5 rounded-md text-[14px] font-medium transition-colors ${
              isActive
                ? 'bg-primary-container/15 text-primary'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
            }`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </aside>
  )
}
