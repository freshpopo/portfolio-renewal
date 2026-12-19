import { useState } from 'react'
import Badge from '../../components/common/Badge'

const sizes = ['default', 'small', 'x-small'] as const

export default function BadgePreview() {
  const [selected, setSelected] = useState('all')
  const filters = ['all', 'publishing', 'design']

  return (
    <section className="section content">
      <div className="section-header">
        <h1 className="section-header-title">Badge</h1>
      </div>

      <div className="section-header"><h2>Size</h2></div>
      <ul className="tag-list">
        {sizes.map(size => (
          <li key={size}><Badge size={size}>{size}</Badge></li>
        ))}
      </ul>

      <div className="section-header"><h2>State</h2></div>
      <ul className="tag-list">
        <li><Badge>Default</Badge></li>
        <li><Badge defaultActive>Selected</Badge></li>
        <li><Badge disabled>Disabled</Badge></li>
        <li><Badge disabled defaultActive>Selected Disabled</Badge></li>
      </ul>

      <div className="section-header"><h2>View</h2></div>
      <ul className="tag-list">
        <li><Badge view>React</Badge></li>
        <li><Badge view active>SCSS</Badge></li>
        <li><Badge view size="small">TypeScript</Badge></li>
        <li><Badge view size="x-small">Vite</Badge></li>
      </ul>

      <div className="section-header"><h2>Filter</h2></div>
      <ul className="tag-list">
        {filters.map(filter => (
          <li key={filter}>
            <Badge active={selected === filter} onActiveChange={() => setSelected(filter)}>
              {filter}
            </Badge>
          </li>
        ))}
      </ul>
    </section>
  )
}
