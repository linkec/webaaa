import type { ProjectStatus } from '@/types'

export const STATUS_META: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  active: { label: '进行中', className: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  paused: { label: '已暂停', className: 'bg-amber-50 text-amber-700 ring-amber-200' },
  completed: { label: '已完成', className: 'bg-brand-50 text-brand-700 ring-brand-200' },
  archived: { label: '已归档', className: 'bg-slate-100 text-slate-600 ring-slate-200' },
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const meta = STATUS_META[status]
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${meta.className}`}
    >
      {meta.label}
    </span>
  )
}
