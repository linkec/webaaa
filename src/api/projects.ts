import type { Project, ProjectInput } from '@/types'
import { delay, read, uid, write } from '@/lib/storage'

const PROJECTS_KEY = 'projects'

function getAll(): Project[] {
  return read<Project[]>(PROJECTS_KEY, [])
}

function seed(owner: string): Project[] {
  const now = new Date().toISOString()
  const samples: Project[] = [
    {
      id: uid(),
      name: '官网改版',
      description: '公司官方网站的全新视觉与交互改版项目。',
      status: 'active',
      owner,
      members: 6,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: uid(),
      name: '移动端 App',
      description: 'iOS / Android 双端客户端的迭代开发。',
      status: 'paused',
      owner,
      members: 9,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: uid(),
      name: '数据看板',
      description: '内部经营数据的可视化分析平台。',
      status: 'completed',
      owner,
      members: 4,
      createdAt: now,
      updatedAt: now,
    },
  ]
  write(PROJECTS_KEY, samples)
  return samples
}

export async function listProjects(owner: string): Promise<Project[]> {
  await delay()
  let projects = getAll()
  if (projects.length === 0) {
    projects = seed(owner)
  }
  return [...projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export async function createProject(
  owner: string,
  input: ProjectInput
): Promise<Project> {
  await delay()
  const now = new Date().toISOString()
  const project: Project = {
    id: uid(),
    ...input,
    owner,
    createdAt: now,
    updatedAt: now,
  }
  write(PROJECTS_KEY, [project, ...getAll()])
  return project
}

export async function updateProject(
  id: string,
  input: ProjectInput
): Promise<Project> {
  await delay()
  const projects = getAll()
  const idx = projects.findIndex((p) => p.id === id)
  if (idx === -1) throw new Error('项目不存在')
  const updated: Project = {
    ...projects[idx],
    ...input,
    updatedAt: new Date().toISOString(),
  }
  projects[idx] = updated
  write(PROJECTS_KEY, projects)
  return updated
}

export async function deleteProject(id: string): Promise<void> {
  await delay()
  write(
    PROJECTS_KEY,
    getAll().filter((p) => p.id !== id)
  )
}
