import { useState, type ReactNode } from 'react'

interface BadgeBaseProps {
  children: ReactNode
  size?: 'default' | 'small' | 'x-small'
  active?: boolean
}

type BadgeProps = BadgeBaseProps & (
  | { view: true; disabled?: never; defaultActive?: never; onActiveChange?: never }
  | { view?: false; disabled?: boolean; defaultActive?: boolean; onActiveChange?: (active: boolean) => void }
)

export default function Badge({
  children,
  size = 'default',
  active,
  view = false,
  disabled = false,
  defaultActive = false,
  onActiveChange,
}: BadgeProps) {
  const [localActive, setLocalActive] = useState(defaultActive)
  const isActive = active ?? (!view && localActive)
  const classes = ['badge', size !== 'default' && size, isActive && 'active']
    .filter(Boolean)
    .join(' ')

  if (view) {
    return <span className={classes}><span>{children}</span></span>
  }

  function toggleActive() {
    const nextActive = !isActive
    if (active === undefined) setLocalActive(nextActive)
    onActiveChange?.(nextActive)
  }

  return (
    <button
      type="button"
      className={classes}
      aria-pressed={isActive}
      disabled={disabled}
      onClick={toggleActive}
    >
      <span>{children}</span>
    </button>
  )
}
