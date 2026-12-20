import type { Project } from '../../data/projects'

export default function ProjectCover({ cover, loading = 'eager' }: {
  cover: Project['cover']
  loading?: 'eager' | 'lazy'
}) {
  return (
    <div className={cover ? 'work-cover' : 'work-cover work-cover-default'} aria-hidden={cover ? undefined : true}>
      {cover && <img src={cover.src} alt={cover.alt} loading={loading} decoding="async" />}
    </div>
  )
}
