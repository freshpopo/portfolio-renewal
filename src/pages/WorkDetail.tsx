import type { ComponentType } from 'react'
import { useParams } from 'react-router'
import Diamond from '../components/common/Diamond'
import ProjectCover from '../components/works/ProjectCover'
import WorkNavigation from '../components/works/WorkNavigation'
import { formatProjectPeriod, sortedProjects } from '../data/projects'
import { workRoles } from '../data/workRoles'
import NotFound from './NotFound'

const projectBodies = import.meta.glob<ComponentType>('../content/works/*.mdx', {
  eager: true,
  import: 'default',
})

export default function WorkDetail() {
  const { projectId } = useParams<{ projectId: string }>()
  const projectIndex = sortedProjects.findIndex(item => item.id === projectId)
  const project = sortedProjects[projectIndex]

  if (!project) return <NotFound />

  const ProjectBody = projectBodies[`../content/works/${project.id}.mdx`]
  const mainRole = project.primaryRoles.length === 1 ? project.primaryRoles[0] : undefined
  const hasCompany = project.company && project.company !== project.client

  return (
    <article className="work-detail">
      <div className="work-detail-cover">
        <ProjectCover cover={project.cover} />
      </div>
      <div className="work-detail-overview">
        <dl className="section content work-detail-content row-10">
          <div className={hasCompany ? 'col-5 col-md-2' : 'col-10 col-md-4'}><dt>고객사</dt><dd>{project.client}</dd></div>
          {hasCompany && (
            <div className="col-5 col-md-2"><dt>근무회사</dt><dd>{project.company}</dd></div>
          )}
          <div className="col-10 col-md-3">
            <dt>작업파트</dt>
            <dd className="work-detail-parts">
              {project.workParts.map(part => (
                <span key={part.label} style={mainRole && part.role === mainRole ? { color: workRoles[mainRole].color } : undefined}>
                  {part.label}
                </span>
              ))}
            </dd>
          </div>
          <div className="col-10 col-md-3"><dt>작업시기</dt><dd>{formatProjectPeriod(project)}</dd></div>
        </dl>
      </div>
      <div className="section content work-detail-content">
        <header className="work-detail-heading">
          <div className="work-detail-roles">
            {project.primaryRoles.map(role => <Diamond key={role} type={role} active size="large" />)}
          </div>
          <h1>{project.title}</h1>
          <p>{project.subtitle}</p>
        </header>
        <dl className="work-detail-spec row-10">
          <div className="col-10 col-md-2"><dt>참여인원</dt><dd>{project.participants}</dd></div>
          <div className="col-10 col-md-3"><dt>협업구성</dt><dd>{project.collaboration.join(', ')}</dd></div>
          <div className="col-10 col-md-5"><dt>담당범위</dt><dd>{project.responsibilities.join(', ')}</dd></div>
          <div className={project.technologies.length ? 'col-10 col-md-5' : 'col-10'}><dt>사용도구</dt><dd>{project.tools.join(', ')}</dd></div>
          {project.technologies.length > 0 && (
            <div className="col-10 col-md-5"><dt>개발환경</dt><dd>{project.technologies.join(', ')}</dd></div>
          )}
        </dl>
        <div className="work-detail-body">
          {ProjectBody ? <ProjectBody /> : <p>{project.summary}</p>}
        </div>
        <WorkNavigation previous={sortedProjects[projectIndex - 1]} next={sortedProjects[projectIndex + 1]} />
      </div>
    </article>
  )
}
