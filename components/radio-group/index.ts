import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as RadioGroup } from './RadioGroup.vue'

export const radioGroupVariants = cva(
  'neobrutalism-radio-group flex flex-col gap-2',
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

export type RadioGroupVariants = VariantProps<typeof radioGroupVariants>