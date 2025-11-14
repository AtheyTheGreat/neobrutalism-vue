import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Skeleton } from './Skeleton.vue'

export const skeletonVariants = cva(
  'neobrutalism-skeleton border-3 border-current bg-gray-300',
  {
    variants: {
      variant: {
        default: '',
      },
      animation: {
        pulse: 'animate-pulse',
        none: '',
      }
    },
    defaultVariants: {
      variant: 'default',
      animation: 'pulse',
    },
  }
)

export type SkeletonVariants = VariantProps<typeof skeletonVariants>