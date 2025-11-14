import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Input } from './Input.vue'

export const inputVariants = cva(
  'neobrutalism-input border-3 border-current rounded-none shadow-[4px_4px_0px_0px_currentColor] w-full outline-none focus:shadow-[0px_0px_0px_2px_currentColor] transition-all duration-100 p-3',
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

export type InputVariants = VariantProps<typeof inputVariants>