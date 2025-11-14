import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Collapsible } from './Collapsible.vue'

export const collapsibleVariants = cva(
  'neobrutalism-collapsible border-3 border-current rounded-none',
  {
    variants: {
      variant: {
        default: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export type CollapsibleVariants = VariantProps<typeof collapsibleVariants>