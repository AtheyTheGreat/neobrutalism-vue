import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as ImageCard } from './ImageCard.vue'

export const imageCardVariants = cva(
  'neobrutalism-image-card border-3 border-current rounded-none bg-white overflow-hidden',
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

export type ImageCardVariants = VariantProps<typeof imageCardVariants>