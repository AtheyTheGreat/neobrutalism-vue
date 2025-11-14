import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Progress } from './Progress.vue'

export const progressVariants = cva(
  'neobrutalism-progress border-3 border-current rounded-none bg-white h-4 overflow-hidden',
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

export type ProgressVariants = VariantProps<typeof progressVariants>