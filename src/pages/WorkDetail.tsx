import { Link, useParams } from 'react-router'

export default function WorkDetail() {
  const { projectId } = useParams<{ projectId: string }>()

  return (
    <section className="section content">
      <div className="section-header">
        <h1 className="section-header-title">Works Detail</h1>
      </div>
      <p>프로젝트 ID: {projectId}</p>
      <Link to="/works">Works 목록</Link>
    </section>
  )
}
