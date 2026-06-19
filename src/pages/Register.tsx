import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthShell } from '@/components/AuthShell'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'

interface Errors {
  username?: string
  email?: string
  password?: string
  confirm?: string
  form?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Register() {
  const { register } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  const validate = (): boolean => {
    const next: Errors = {}
    if (username.trim().length < 3) next.username = '用户名至少 3 个字符'
    if (!emailPattern.test(email)) next.email = '请输入有效的邮箱地址'
    if (password.length < 6) next.password = '密码至少 6 位'
    if (confirm !== password) next.confirm = '两次输入的密码不一致'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await register({ username, email, password })
      notify('注册成功，已自动登录', 'success')
      navigate('/', { replace: true })
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : '注册失败' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      title="创建账号"
      subtitle="填写以下信息完成注册"
      footer={
        <>
          已有账号？{' '}
          <Link to="/login" className="font-medium text-brand-600 hover:text-brand-700">
            返回登录
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="用户名"
          name="username"
          placeholder="至少 3 个字符"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={errors.username}
        />
        <Input
          label="邮箱"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <Input
          label="密码"
          name="password"
          type="password"
          placeholder="至少 6 位"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Input
          label="确认密码"
          name="confirm"
          type="password"
          placeholder="再次输入密码"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={errors.confirm}
        />
        {errors.form && <p className="text-sm text-rose-600">{errors.form}</p>}
        <Button type="submit" loading={loading} className="w-full">
          注册
        </Button>
      </form>
    </AuthShell>
  )
}
