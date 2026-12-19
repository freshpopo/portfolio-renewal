export const workRoles = {
  plan: { label: '기획', color: 'var(--color-default-warning)' },
  design: { label: '디자인', color: 'var(--color-default-secondary)' },
  publishing: { label: '웹퍼블리싱', color: 'var(--color-default-primary)' },
  develop: { label: '개발', color: 'var(--color-default-help)' },
} as const

export type WorkRole = keyof typeof workRoles
