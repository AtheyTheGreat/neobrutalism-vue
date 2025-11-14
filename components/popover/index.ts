import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Popover } from './Popover.vue'

export const popoverVariants = cva(
  'neobrutalism-popover border-3 border-current bg-white p-4 min-w-48',
  {
    variants: {
      variant: {
        default: '',
      },
      side: {
        top: 'left-0 bottom-full mb-2',
        right: 'top-0 left-full ml-2',
        bottom: 'left-0 top-full mt-2',
        left: 'top-0 right-full mr-2',
      }
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export type PopoverVariants = VariantProps<typeof popoverVariants>