import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as HoverCard } from './HoverCard.vue'

export const hoverCardVariants = cva(
  'neobrutalism-hover-card border-3 border-current bg-white',
  {
    variants: {
      variant: {
        default: '',
      },
      side: {
        top: 'bottom-full mb-2',
        right: 'left-full ml-2',
        bottom: 'top-full mt-2',
        left: 'right-full mr-2',
      }
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export type HoverCardVariants = VariantProps<typeof hoverCardVariants>