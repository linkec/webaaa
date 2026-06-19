import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { StatusBadge, STATUS_META } from '@/components/ui/StatusBadge'
import { ProjectFormModal } from '@/components/ProjectFormModal'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { EditIcon, PlusIcon, SearchIcon, TrashIcon, UsersIcon } from '@/components/icons'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import {
  createProject,
  deleteProject,
  listProjects,
  updateProject,
} from '@/api/projects'
import type { Project, ProjectInput, ProjectStatus } from '@/types'

type Filter = ProjectStatus | 'all'

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'active', label: STATUS_META.active.label },
  { value: 'paused', label: STATUS_META.paused.label },
  { value: 'completed', label: STATUS_META.completed.label },
  { value: 'archived', label: STATUS_META.archived.label },
]

export default function Projects() {
  const { user } = useAuth()
  const { notify } = useToast()

  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const [deleting, setDeleting] = useState<Project | null>(null)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    if (!user) return
    listProjects(user.username)
      .then(setProjects)
      .finally(() => setLoading(false))
  }, [user])

  const visible = useMemo(() => {
    const kw = search.trim().toLowerCase()
    return projects.filter((p) => {
      const matchFilter = filter === 'all' || p.status === filter
      const matchKw =
        !kw ||
        p.name.toLowerCase().includes(kw) ||
        p.description.toLowerCase().includes(kw)
      return matchFilter && matchKw
    })
  }, [projects, search, filter])

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (project: Project) => {
    setEditing(project)
    setModalOpen(true)
  }

  const handleSubmit = async (input: ProjectInput) => {
    if (!user) return
    setSubmitting(true)
    try {
      if (editing) {
        const updated = await updateProject(editing.id, input)
        setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
        notify('项目已更新', 'success')
      } else {
        const created = await createProject(user.username, input)
        setProjects((prev) => [created, ...prev])
        notify('项目创建成功', 'success')
      }
      setModalOpen(false)
    } catch (err) {
      notify(err instanceof Error ? err.message : '操作失败', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!deleting) return
    setConfirming(true)
    try {
      await deleteProject(deleting.id)
      setProjects((prev) => prev.filter((p) => p.id !== deleting.id))
      notify('项目已删除', 'success')
      setDeleting(null)
    } catch (err) {
      notify(err instanceof Error ? err.message : '删除失败', 'error')
    } finally {
      setConfirming(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">项目管理</h2>
          <p className="mt-1 text-sm text-slate-500">
            共 {projects.length} 个项目，当前显示 {visible.length} 个
          </p>
        </div>
        <Button onClick={openCreate}>
          <PlusIcon className="h-4 w-4" />
          新建项目
        </Button>
      </div>

      {/* 工具栏 */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 sm:max-w-xs">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
            <SearchIcon className="h-4 w-4" />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索项目名称或描述"
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm shadow-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                filter === f.value
                  ? 'bg-brand-600 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-300 hover:bg-slate-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* 内容区 */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-44 animate-pulse rounded-xl bg-slate-200" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <SearchIcon className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium text-slate-700">没有找到匹配的项目</p>
          <p className="mt-1 text-sm text-slate-400">试试调整搜索或筛选条件，或创建一个新项目</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <div
              key={p.id}
              className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-slate-900">{p.name}</h3>
                <StatusBadge status={p.status} />
              </div>
              <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-500">
                {p.description || '暂无描述'}
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
                <UsersIcon className="h-4 w-4" />
                {p.members} 名成员
                <span className="mx-1">·</span>
                {new Date(p.updatedAt).toLocaleDateString('zh-CN')}
              </div>
              <div className="mt-4 flex gap-2 border-t border-slate-100 pt-4">
                <Button
                  size="sm"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => openEdit(p)}
                >
                  <EditIcon className="h-4 w-4" />
                  编辑
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-rose-600 hover:bg-rose-50"
                  onClick={() => setDeleting(p)}
                >
                  <TrashIcon className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ProjectFormModal
        open={modalOpen}
        project={editing}
        submitting={submitting}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={deleting !== null}
        title="删除项目"
        message={`确定要删除「${deleting?.name}」吗？此操作不可撤销。`}
        confirming={confirming}
        onCancel={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </div>
  )
}
