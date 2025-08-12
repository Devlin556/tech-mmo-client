import { game } from '../../proto/game'
export type PlayerId = string

export type Skill = { level: number; xp: number }
export type Skills = Record<string, Skill>

export type Player = {
  id: PlayerId
  skills: Skills
}

export function mapPbSkills(pbSkills: Record<string, game.ISkillVO> | null | undefined): Skills {
  if (!pbSkills) return {}
  const out: Skills = {}
  for (const [tech, vo] of Object.entries(pbSkills).sort(([firstName], [secondName]) => firstName.localeCompare(secondName))) {
    out[tech] = { level: vo.level ?? 0, xp: vo.xp ?? 0 }
  }
  return out
}


