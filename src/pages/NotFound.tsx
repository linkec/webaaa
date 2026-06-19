import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <p className="text-7xl font-bold text-brand-600">404</p>
      <h1 className="mt-4 text-xl font-semibold text-slate-900">页面不存在</h1>
      <p className="mt-2 text-sm text-slate-500">您访问的页面可能已被移动或删除。</p>
      <Link to="/" className="mt-6">
        <Button>返回首页</Button>
      </Link>
    </div>
  )
}
