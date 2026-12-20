import { Fragment } from 'react'
import { Link } from 'react-router'
import Diamond from '../components/common/Diamond'
import { careerCompanies, getCareerProjects, type CareerProject } from '../data/career'
import { formatProjectPeriod } from '../data/projects'

interface CareerProjectItemProps {
  project: CareerProject
  hasWorkDetail: boolean
  showClient: boolean
  showDivider: boolean
}

function CareerProjectItem({ project, hasWorkDetail, showClient, showDivider }: CareerProjectItemProps) {
  const fields = [
    { label: '고객사', value: showClient ? project.client : undefined },
    { label: '작업파트', value: project.workParts.map(part => part.label).join(' · ') },
    { label: '담당범위', value: project.responsibilities?.join(', ') },
    { label: '개발환경', value: project.technologies.join(', ') },
  ].filter(field => field.value)

  return (
    <article className="career-project">
      {showDivider && <hr className="career-project-divider" />}
      <div className="career-project-content">
        <header className="career-project-heading">
          <div className="career-project-title">
            <div className="career-title-and-diamond">
              {project.primaryRoles.length > 0 && (
                <span className="career-project-roles">
                  {project.primaryRoles.map(role => <Diamond key={role} type={role} size="small" active />)}
                </span>
              )}
              <h3>{project.title}</h3>
            </div>
            {project.subtitle && <p>{project.subtitle}</p>}
          </div>
          <div className="career-project-period-and-link">
            <p>{formatProjectPeriod(project)}</p>
            {hasWorkDetail && (
              <Link to={`/works/${project.id}`} aria-label={`${project.title} Works 상세`}>
                Works 상세 →
              </Link>
            )}
          </div>
        </header>
        <dl className="career-project-info">
          {fields.map(field => (
            <div key={field.label}>
              <dt>{field.label}</dt>
              <dd>{field.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}

export default function Career() {
  return (
    <section className="section content career-page">
      <div className="section-header">
        <h1 className="section-header-title">Career</h1>
        <Diamond />
        <p className="section-header-desc">지금까지의 경력</p>
      </div>
      <div className="career-list">
        {careerCompanies.map((company, index) => (
          <Fragment key={company.id}>
            {index > 0 && <hr className="career-company-divider" />}
            <section className="career-company" aria-labelledby={`career-${company.id}`}>
              <header className="career-company-info">
                <p className="career-company-period">{company.period ?? '프로젝트 참여'}</p>
                <h2 id={`career-${company.id}`}>{company.name}</h2>
                <p className="career-company-position">{company.position}</p>
              </header>
              <div className="career-company-projects">
                {company.overview && (
                  <dl className="career-company-overview">
                    <dt>주요 업무</dt>
                    <dd>{company.overview}</dd>
                  </dl>
                )}
                <div className="career-projects">
                  {getCareerProjects(company).map(({ project, hasWorkDetail }, index) => (
                    <CareerProjectItem
                      key={project.id}
                      project={project}
                      hasWorkDetail={hasWorkDetail}
                      showClient={!company.hideClientFor?.includes(project.id)}
                      showDivider={Boolean(company.overview) || index > 0}
                    />
                  ))}
                </div>
              </div>
            </section>
          </Fragment>
        ))}
      </div>
    </section>
  )
}
