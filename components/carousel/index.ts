import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Carousel } from './Carousel.vue'

export const carouselVariants = cva(
  'neobrutalism-carousel border-3 border-current rounded-none overflow-hidden',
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

export type CarouselVariants = VariantProps<typeof carouselVariants>