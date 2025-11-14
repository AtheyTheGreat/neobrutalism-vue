import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Label } from './Label.vue'

export const labelVariants = cva(
  'neobrutalism-label font-bold uppercase tracking-wide',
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

export type LabelVariants = VariantProps<typeof labelVariants>