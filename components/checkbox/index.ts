import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Checkbox } from './Checkbox.vue'

export const checkboxVariants = cva(
  'neobrutalism-base border-3 border-current rounded-none shadow-[4px_4px_0px_0px_currentColor] size-5 cursor-pointer accent-current focus:shadow-[0px_0px_0px_2px_currentColor] transition-all duration-100',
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

export type CheckboxVariants = VariantProps<typeof checkboxVariants>