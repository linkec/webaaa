import type { StoredUser, User } from '@/types'
import { delay, read, remove, uid, write } from '@/lib/storage'

const USERS_KEY = 'users'
const SESSION_KEY = 'session'

function toPublicUser(u: StoredUser): User {
  const { password: _password, ...rest } = u
  void _password
  return rest
}

function getUsers(): StoredUser[] {
  return read<StoredUser[]>(USERS_KEY, [])
}

/** 首次启动时写入一个演示账号，方便直接登录体验。 */
function seedDemoUser(): StoredUser[] {
  const users = getUsers()
  if (users.length > 0) return users
  const demo: StoredUser = {
    id: uid(),
    username: 'admin',
    email: 'admin@webaaa.dev',
    password: 'admin123',
    createdAt: new Date().toISOString(),
  }
  write(USERS_KEY, [demo])
  return [demo]
}

export interface Credentials {
  account: string // 用户名或邮箱
  password: string
}

export interface RegisterInput {
  username: string
  email: string
  password: string
}

export async function login(creds: Credentials): Promise<User> {
  await delay()
  const users = seedDemoUser()
  const account = creds.account.trim().toLowerCase()
  const found = users.find(
    (u) =>
      u.username.toLowerCase() === account ||
      u.email.toLowerCase() === account
  )
  if (!found || found.password !== creds.password) {
    throw new Error('账号或密码错误')
  }
  const publicUser = toPublicUser(found)
  write(SESSION_KEY, publicUser)
  return publicUser
}

export async function register(input: RegisterInput): Promise<User> {
  await delay()
  const users = getUsers()
  const username = input.username.trim()
  const email = input.email.trim().toLowerCase()

  if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    throw new Error('用户名已被占用')
  }
  if (users.some((u) => u.email.toLowerCase() === email)) {
    throw new Error('邮箱已被注册')
  }

  const newUser: StoredUser = {
    id: uid(),
    username,
    email,
    password: input.password,
    createdAt: new Date().toISOString(),
  }
  write(USERS_KEY, [...users, newUser])

  const publicUser = toPublicUser(newUser)
  write(SESSION_KEY, publicUser)
  return publicUser
}

export function logout(): void {
  remove(SESSION_KEY)
}

export function getCurrentUser(): User | null {
  return read<User | null>(SESSION_KEY, null)
}
