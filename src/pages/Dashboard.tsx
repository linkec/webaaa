import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { StatusBadge, STATUS_META } from '@/components/ui/StatusBadge'
import { ProjectsIcon, UsersIcon } from '@/components/icons'
import { useAuth } from '@/context/AuthContext'
import { listProjects } from '@/api/projects'
import type { Project, ProjectStatus } from '@/types'

export default function Dashboard() {
  const { user } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    listProjects(user.username)
      .then(setProjects)
      .finally(() => setLoading(false))
  }, [user])

  const stats = useMemo(() => {
    const byStatus = (s: ProjectStatus) =>
      projects.filter((p) => p.status === s).length
    return {
      total: projects.length,
      active: byStatus('active'),
      completed: byStatus('completed'),
      members: projects.reduce((sum, p) => sum + p.members, 0),
    }
  }, [projects])

  const cards = [
    { label: '项目总数', value: stats.total, icon: ProjectsIcon, accent: 'bg-brand-50 text-brand-600' },
    { label: '进行中', value: stats.active, icon: ProjectsIcon, accent: 'bg-emerald-50 text-emerald-600' },
    { label: '已完成', value: stats.completed, icon: ProjectsIcon, accent: 'bg-amber-50 text-amber-600' },
    { label: '成员总数', value: stats.members, icon: UsersIcon, accent: 'bg-violet-50 text-violet-600' },
  ]

  const recent = projects.slice(0, 5)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">仪表盘</h2>
        <p className="mt-1 text-sm text-slate-500">项目整体概览与最新动态</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">{c.label}</span>
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${c.accent}`}>
                <c.icon className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {loading ? '—' : c.value}
            </p>
          </div>
        ))}
      </div>

      {/* 状态分布 + 最近项目 */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 font-semibold text-slate-900">状态分布</h3>
          <div className="space-y-3">
            {(Object.keys(STATUS_META) as ProjectStatus[]).map((s) => {
              const count = projects.filter((p) => p.status === s).length
              const pct = stats.total ? Math.round((count / stats.total) * 100) : 0
              return (
                <div key={s}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-slate-600">{STATUS_META[s].label}</span>
                    <span className="text-slate-400">{count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-brand-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">最近项目</h3>
            <Link to="/projects" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              查看全部 →
            </Link>
          </div>
          {loading ? (
            <p className="py-8 text-center text-sm text-slate-400">加载中…</p>
          ) : recent.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">暂无项目</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recent.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-800">{p.name}</p>
                    <p className="truncate text-xs text-slate-400">{p.description || '暂无描述'}</p>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
