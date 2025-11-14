import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Card } from './Card.vue'

export const cardVariants = cva(
  'neobrutalism-card bg-white border-3 border-current shadow-[4px_4px_0px_0px_currentColor] rounded-none',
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

export type CardVariants = VariantProps<typeof cardVariants>