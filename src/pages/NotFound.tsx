import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="section content">
      <div className="section-header">
        <h1 className="section-header-title">페이지를 찾을 수 없습니다.</h1>
      </div>
      <Link to="/">Home으로 이동</Link>
    </section>
  )
}
