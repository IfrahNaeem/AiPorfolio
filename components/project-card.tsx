import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '@/data/projects';
import { ProjectArt } from './project-art';
import { TiltCard } from './motion';
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <TiltCard className={`project-card project-card-${index}`}><Link href={`/work/${project.slug}`} className="project-link"><ProjectArt kind={project.cover}/><div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div><div className="project-card-bottom"><div><h3>{project.title}</h3><p>{project.intro}</p></div><span className="project-arrow"><ArrowUpRight size={19}/></span></div></Link></TiltCard>;
}
