import type { ProjectCase } from '../data/projects'
import { ProjectCaseCard } from './ProjectCaseCard'

export interface ProjectCardProps {
  project: ProjectCase
  isLarge?: boolean
}

export function ProjectCard({ project, isLarge = false }: ProjectCardProps) {
  return <ProjectCaseCard project={project} isLarge={isLarge} />
}
