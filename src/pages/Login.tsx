import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthShell } from '@/components/AuthShell'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'

interface LocationState {
  from?: { pathname: string }
}

export default function Login() {
  const { login } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!account.trim() || !password) {
      setError('请输入账号和密码')
      return
    }
    setLoading(true)
    try {
      await login({ account, password })
      notify('登录成功，欢迎回来！', 'success')
      const to = (location.state as LocationState)?.from?.pathname ?? '/'
      navigate(to, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      title="登录账号"
      subtitle="欢迎回来，请输入您的账号信息"
      footer={
        <>
          还没有账号？{' '}
          <Link to="/register" className="font-medium text-brand-600 hover:text-brand-700">
            立即注册
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="用户名 / 邮箱"
          name="account"
          autoComplete="username"
          placeholder="admin"
          value={account}
          onChange={(e) => setAccount(e.target.value)}
        />
        <Input
          label="密码"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <Button type="submit" loading={loading} className="w-full">
          登录
        </Button>
      </form>

      <div className="mt-4 rounded-lg bg-brand-50 px-4 py-3 text-xs text-brand-700">
        演示账号：<span className="font-medium">admin</span> / 密码：
        <span className="font-medium">admin123</span>
      </div>
    </AuthShell>
  )
}
