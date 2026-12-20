import type { CSSProperties } from 'react'

import { workRoles, type WorkRole } from '../../data/workRoles'

interface DiamondProps {
  type?: WorkRole | 'default'
  roles?: readonly WorkRole[]
  size?: 'xsmall' | 'small' | 'default' | 'large'
  thickness?: 'default' | 'bold'
  active?: boolean
  filled?: boolean
  decorative?: boolean
}

export default function Diamond({
  type = 'default',
  roles,
  size = 'default',
  thickness = 'default',
  active = false,
  filled = false,
  decorative = false,
}: DiamondProps) {
  const selectedRoles = [...new Set(roles ?? (type === 'default' ? [] : [type]))]
  const colors = Object.fromEntries(
    selectedRoles.map((role, index) => ['--diamond-role-' + (index + 1), workRoles[role].color]),
  ) as CSSProperties
  const label = selectedRoles.map(role => workRoles[role].label).join(', ')
  const isDecorative = decorative || !label
  const classes = [
    'diamond',
    size !== 'default' && size,
    thickness !== 'default' && thickness,
    active && 'active',
    filled && 'filled',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span
      className={classes}
      style={colors}
      data-role-count={selectedRoles.length}
      role={isDecorative ? undefined : 'img'}
      aria-label={isDecorative ? undefined : label}
      aria-hidden={isDecorative || undefined}
    >
      <svg viewBox="0 0 12 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="diamond-path" d="M6 0L12 10L6 20L0 10Z" />
      </svg>
    </span>
  )
}
