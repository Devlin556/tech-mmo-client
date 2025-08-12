import { game } from '../../proto/game'
export type ProjectId = string

export type Project = {
  id: ProjectId
  name: string
  status: string
  progress_percent: number
}

export function mapPbProjectSummary(p: game.IProjectSummary): Project {
  return {
    id: p.id || '',
    name: p.name || '',
    status: p.status || '',
    progress_percent: p.progress_percent ?? 0,
  }
}

export function mapPbProjectSummaries(items: game.IProjectSummary[] | null | undefined): Project[] {
  if (!items) return []
  return items.map(mapPbProjectSummary)
}


