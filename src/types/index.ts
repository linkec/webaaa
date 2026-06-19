export interface User {
  id: string
  username: string
  email: string
  createdAt: string
}

/** 内部存储用户，含密码（仅 mock，真实项目绝不应这样存储）。 */
export interface StoredUser extends User {
  password: string
}

export type ProjectStatus = 'active' | 'paused' | 'completed' | 'archived'

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  owner: string
  members: number
  createdAt: string
  updatedAt: string
}

export interface ProjectInput {
  name: string
  description: string
  status: ProjectStatus
  members: number
}
