import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Tooltip } from './Tooltip.vue'

export const tooltipVariants = cva(
  'neobrutalism-tooltip border-3 border-current bg-white px-3 py-2 text-sm font-bold whitespace-nowrap',
  {
    variants: {
      variant: {
        default: '',
      },
      side: {
        top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
        right: 'top-1/2 left-full ml-2 transform -translate-y-1/2',
        bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
        left: 'top-1/2 right-full mr-2 transform -translate-y-1/2',
      }
    },
    defaultVariants: {
      variant: 'default',
      side: 'top',
    },
  }
)

export type TooltipVariants = VariantProps<typeof tooltipVariants>