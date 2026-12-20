import Diamond from '../../components/common/Diamond'
import { workRoles, type WorkRole } from '../../data/workRoles'

const roles = Object.keys(workRoles) as WorkRole[]
const sizes = ['xsmall', 'small', 'default', 'large'] as const
const thicknesses = ['default', 'bold'] as const

export default function DiamondPreview() {
  return (
    <section className="section content">
      <div className="section-header">
        <h1 className="section-header-title">Diamond</h1>
      </div>

      <div className="section-header"><h2>Size</h2></div>
      <ul className="tag-list">
        {sizes.map(size => (
          <li key={size}><Diamond size={size} /> {size}</li>
        ))}
      </ul>

      <div className="section-header"><h2>Thickness</h2></div>
      <ul className="tag-list">
        {thicknesses.map(thickness => (
          <li key={thickness}>
            {sizes.map(size => (
              <Diamond key={size} size={size} thickness={thickness} />
            ))} {thickness}
          </li>
        ))}
      </ul>

      <div className="section-header"><h2>Fill</h2></div>
      <ul className="tag-list">
        <li><Diamond /> Default</li>
        <li><Diamond filled /> Filled</li>
      </ul>

      <div className="section-header"><h2>Work role</h2></div>
      <ul className="tag-list">
        {roles.map(role => (
          <li key={role}>
            <Diamond type={role} active decorative /> {workRoles[role].label}
          </li>
        ))}
      </ul>

      <div className="section-header"><h2>Hover / Focus</h2></div>
      <ul className="tag-list">
        <li className="diamond-trigger" tabIndex={0}>
          <Diamond type="publishing" decorative /> 웹퍼블리싱
        </li>
        <li className="diamond-trigger" tabIndex={0}>
          <Diamond roles={['plan', 'design', 'publishing']} decorative /> 기획 · 디자인 · 웹퍼블리싱
        </li>
        <li className="diamond-trigger" tabIndex={0}>
          <Diamond roles={roles} decorative /> 전체 역할
        </li>
      </ul>
    </section>
  )
}
