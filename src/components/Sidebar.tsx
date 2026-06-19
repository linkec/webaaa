import { NavLink } from 'react-router-dom'
import { DashboardIcon, ProjectsIcon, SettingsIcon } from './icons'

const nav = [
  { to: '/', label: '仪表盘', icon: DashboardIcon, end: true },
  { to: '/projects', label: '项目管理', icon: ProjectsIcon, end: false },
  { to: '/settings', label: '系统设置', icon: SettingsIcon, end: false },
]

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
      <div className="flex h-16 items-center gap-2.5 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 font-bold text-white">
          W
        </div>
        <span className="text-lg font-semibold text-slate-900">WebAAA</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {nav.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 text-xs text-slate-400">
        © 2026 WebAAA Admin
      </div>
    </aside>
  )
}
