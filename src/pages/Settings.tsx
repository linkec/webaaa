import { useAuth } from '@/context/AuthContext'

export default function Settings() {
  const { user } = useAuth()
  if (!user) return null

  const rows = [
    { label: '用户名', value: user.username },
    { label: '邮箱', value: user.email },
    { label: '用户 ID', value: user.id },
    { label: '注册时间', value: new Date(user.createdAt).toLocaleString('zh-CN') },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">系统设置</h2>
        <p className="mt-1 text-sm text-slate-500">账户信息概览</p>
      </div>

      <div className="max-w-2xl rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-4 border-b border-slate-100 p-6">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-2xl font-semibold text-white">
            {user.username.charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="text-lg font-semibold text-slate-900">{user.username}</p>
            <p className="text-sm text-slate-500">{user.email}</p>
          </div>
        </div>
        <dl className="divide-y divide-slate-100">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-4 px-6 py-4">
              <dt className="text-sm text-slate-500">{r.label}</dt>
              <dd className="text-sm font-medium text-slate-800">{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="text-xs text-slate-400">
        提示：本系统为前端演示版本，所有数据保存在浏览器 localStorage 中。
      </p>
    </div>
  )
}
