import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Resizable } from './Resizable.vue'

export const resizableVariants = cva(
  'neobrutalism-resizable flex',
  {
    variants: {
      variant: {
        default: '',
      },
      direction: {
        horizontal: 'flex-row',
        vertical: 'flex-col',
      }
    },
    defaultVariants: {
      variant: 'default',
      direction: 'horizontal',
    },
  }
)

export type ResizableVariants = VariantProps<typeof resizableVariants>