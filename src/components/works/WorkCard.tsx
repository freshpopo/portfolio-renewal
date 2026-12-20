import { Link } from 'react-router'
import Diamond from '../common/Diamond'
import ProjectCover from './ProjectCover'
import { formatProjectPeriod, type Project } from '../../data/projects'

export default function WorkCard({ project }: { project: Project }) {
  return (
    <article className="work-card">
      <Link className="work-card-link" to={`/works/${project.id}`}>
        <div className="work-card-heading">
          <div className="work-card-media">
            <ProjectCover cover={project.cover} loading="lazy" />
          </div>
          <div className="work-card-title-wrap">
            <h2 className="work-card-title">{project.title}</h2>
          </div>
        </div>
        <div className="work-card-info">
          <p className="work-card-subtitle">{project.subtitle}</p>
          <div className="work-card-meta">
            {project.primaryRoles.length > 0 && (
              <div className="work-card-roles">
                {project.primaryRoles.map(role => <Diamond key={role} type={role} size={'xsmall'} active />)}
              </div>
            )}
            <span>{formatProjectPeriod(project)}</span>
          </div>
          <p className="work-card-summary">{project.summary}</p>
        </div>
      </Link>
    </article>
  )
}
