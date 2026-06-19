import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { LogoutIcon } from './icons'

export function Header() {
  const { user, logout } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    logout()
    notify('已安全退出登录', 'info')
    navigate('/login', { replace: true })
  }

  const initial = user?.username.charAt(0).toUpperCase() ?? '?'

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div>
        <h1 className="text-base font-semibold text-slate-900">后台管理系统</h1>
        <p className="text-xs text-slate-400">欢迎回来，{user?.username}</p>
      </div>

      <div className="relative">
        <button
          onClick={() => setOpen((v) => !v)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          className="flex items-center gap-2 rounded-full py-1 pr-2 pl-1 transition hover:bg-slate-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
            {initial}
          </span>
          <span className="hidden text-sm font-medium text-slate-700 sm:block">
            {user?.username}
          </span>
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg">
            <div className="border-b border-slate-100 px-4 py-2.5">
              <p className="truncate text-sm font-medium text-slate-900">
                {user?.username}
              </p>
              <p className="truncate text-xs text-slate-400">{user?.email}</p>
            </div>
            <button
              onMouseDown={handleLogout}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-rose-600 transition hover:bg-rose-50"
            >
              <LogoutIcon className="h-4 w-4" />
              退出登录
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
