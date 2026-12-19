import Diamond from '../components/common/Diamond'
import WorkCard from '../components/works/WorkCard'
import { projects } from '../data/projects'

export default function Works() {
  const sortedProjects = projects.toSorted((a, b) => {
    if (!a.endDate && b.endDate) return -1
    if (a.endDate && !b.endDate) return 1
    return (b.endDate ?? b.startDate).localeCompare(a.endDate ?? a.startDate)
  })

  return (
    <section className="section content works-page">
      <div className="section-header">
        <h1 className="section-header-title">Works</h1>
        <Diamond />
        <p className="section-header-desc">지금까지 해온 작업물</p>
      </div>
      <div className="works-list row">
        {sortedProjects.map(project => <div key={project.id} className="col-12 col-sm-6 col-lg-4"><WorkCard project={project} /></div>)}
      </div>
    </section>
  )
}
