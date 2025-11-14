import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Marquee } from './Marquee.vue'

export const marqueeVariants = cva(
  'neobrutalism-marquee overflow-hidden whitespace-nowrap',
  {
    variants: {
      variant: {
        default: '',
      },
      direction: {
        left: 'animate-marquee-left',
        right: 'animate-marquee-right',
        up: 'animate-marquee-up',
        down: 'animate-marquee-down',
      },
      speed: {
        slow: 'animate-duration-[40s]',
        normal: 'animate-duration-[20s]',
        fast: 'animate-duration-[10s]',
      }
    },
    defaultVariants: {
      variant: 'default',
      direction: 'left',
      speed: 'normal',
    },
  }
)

export type MarqueeVariants = VariantProps<typeof marqueeVariants>