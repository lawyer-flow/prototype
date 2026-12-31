import type { Stage, Section } from '../types/navigation'

export function getConfig() {
  const lab = new URLSearchParams(location.search).has('lab')
  const sprint = /^#sprint=([1-4])$/.exec(location.hash)?.[1]
  const stage = Number(sprint || 4) as Stage
  const home: Section = stage === 4 ? 'agenda' : 'clients'
  const sections: Section[] = ['clients']
  if (stage >= 2) sections.push('cases')
  if (stage === 4) sections.unshift('agenda')
  const key =
    'lawyer-flow.prototype.v11.' + (lab ? 'lab' : sprint ? 'sprint' : 'demo') + '.' + stage
  return { lab, sprint, stage, home, sections, key }
}

export type Config = ReturnType<typeof getConfig>
