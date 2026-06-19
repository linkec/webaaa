import { useEffect, useState, type FormEvent } from 'react'
import { Modal } from './ui/Modal'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { STATUS_META } from './ui/StatusBadge'
import type { Project, ProjectInput, ProjectStatus } from '@/types'

interface Props {
  open: boolean
  project: Project | null
  submitting: boolean
  onClose: () => void
  onSubmit: (input: ProjectInput) => void
}

const STATUS_OPTIONS = Object.keys(STATUS_META) as ProjectStatus[]

const empty: ProjectInput = {
  name: '',
  description: '',
  status: 'active',
  members: 1,
}

export function ProjectFormModal({
  open,
  project,
  submitting,
  onClose,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<ProjectInput>(empty)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setError('')
      setForm(
        project
          ? {
              name: project.name,
              description: project.description,
              status: project.status,
              members: project.members,
            }
          : empty
      )
    }
  }, [open, project])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('请输入项目名称')
      return
    }
    onSubmit({ ...form, name: form.name.trim(), description: form.description.trim() })
  }

  return (
    <Modal open={open} title={project ? '编辑项目' : '新建项目'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="项目名称"
          name="name"
          placeholder="例如：官网改版"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          error={error}
        />

        <div className="space-y-1.5">
          <label htmlFor="description" className="block text-sm font-medium text-slate-700">
            项目描述
          </label>
          <textarea
            id="description"
            rows={3}
            placeholder="简要描述项目目标与范围"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="status" className="block text-sm font-medium text-slate-700">
              状态
            </label>
            <select
              id="status"
              value={form.status}
              onChange={(e) =>
                setForm((f) => ({ ...f, status: e.target.value as ProjectStatus }))
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {STATUS_META[s].label}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="成员数量"
            name="members"
            type="number"
            min={1}
            value={form.members}
            onChange={(e) =>
              setForm((f) => ({ ...f, members: Math.max(1, Number(e.target.value) || 1) }))
            }
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            取消
          </Button>
          <Button type="submit" loading={submitting}>
            {project ? '保存修改' : '创建项目'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
