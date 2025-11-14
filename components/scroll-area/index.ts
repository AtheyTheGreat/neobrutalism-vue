import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as ScrollArea } from './ScrollArea.vue'

export const scrollAreaVariants = cva(
  'neobrutalism-scroll-area border-3 border-current rounded-none',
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

export type ScrollAreaVariants = VariantProps<typeof scrollAreaVariants>