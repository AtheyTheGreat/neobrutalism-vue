import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Textarea } from './Textarea.vue'

export const textareaVariants = cva(
  'neobrutalism-textarea border-3 border-current rounded-none p-3 w-full outline-none focus:shadow-[0px_0px_0px_2px_currentColor] transition-all duration-100 resize-none',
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

export type TextareaVariants = VariantProps<typeof textareaVariants>