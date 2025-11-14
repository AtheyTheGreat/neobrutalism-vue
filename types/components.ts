// shared types for the neobrutalism-vue library
export interface BaseProps {
  class?: string
}

export type Variant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline'

export type Size = 'sm' | 'default' | 'lg'

export interface BaseComponentProps extends BaseProps {
  variant?: Variant
  size?: Size
}