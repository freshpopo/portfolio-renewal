import type { Project } from '../../data/projects'

export default function ProjectCover({ cover, loading = 'eager' }: {
  cover: Project['cover']
  loading?: 'eager' | 'lazy'
}) {
  return (
    <div className="work-cover" aria-hidden={cover ? undefined : true}>
      {cover ? <img src={cover.src} alt={cover.alt} loading={loading} decoding="async" /> : <span>대표 이미지 등록 예정</span>}
    </div>
  )
}
