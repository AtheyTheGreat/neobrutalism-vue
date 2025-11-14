import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Select } from './Select.vue'

export const selectVariants = cva(
  'neobrutalism-select border-3 border-current bg-white',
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

export type SelectVariants = VariantProps<typeof selectVariants>