export type Size = 'small' | 'medium' | 'large'
export type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
export type Status = 'default' | 'success' | 'warning' | 'error'

export interface BaseComponentProps {
  size?: Size
  disabled?: boolean
}

export interface ComponentMeta {
  name: string
  displayName: string
  description: string
  category: string
  version: string
  component: unknown
}
