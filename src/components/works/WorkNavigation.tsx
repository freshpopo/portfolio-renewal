import { Link } from 'react-router'
import type { Project } from '../../data/projects'

interface WorkNavigationProps {
  previous?: Project
  next?: Project
}

export default function WorkNavigation({ previous, next }: WorkNavigationProps) {
  return (
    <nav className="work-detail-navigation" aria-label="프로젝트 이동">
      {previous && (
        <Link className="work-nav-link work-nav-prev" to={`/works/${previous.id}`} aria-label={`PREV: ${previous.title}`}>
          <span>PREV</span>
          <svg className="work-nav-arrow" viewBox="0 0 240 54" preserveAspectRatio="none" aria-hidden="true">
            <path d="M239.5 .5H.5L54 53.5" />
          </svg>
        </Link>
      )}

      <Link className="work-nav-link work-nav-list" to="/works" aria-label="LIST: Works 목록">
        <svg viewBox="0 0 180 108" preserveAspectRatio="none" aria-hidden="true">
          <path d="M.5 54L54 107.5M126 .5L179.5 54" />
          <path className="work-nav-hover-lines" d="M126 .5L.5 54" pathLength={1} />
          <path className="work-nav-hover-lines" d="M54 107.5L179.5 54" pathLength={1} />
        </svg>
        <span>LIST</span>
      </Link>

      {next && (
        <Link className="work-nav-link work-nav-next" to={`/works/${next.id}`} aria-label={`NEXT: ${next.title}`}>
          <svg className="work-nav-arrow" viewBox="0 0 240 54" preserveAspectRatio="none" aria-hidden="true">
            <path d="M.5 53.5H239.5L186 .5" />
          </svg>
          <span>NEXT</span>
        </Link>
      )}
    </nav>
  )
}
