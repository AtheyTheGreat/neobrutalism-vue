import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Slider } from './Slider.vue'

export const sliderVariants = cva(
  'neobrutalism-slider flex flex-col gap-2',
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

export type SliderVariants = VariantProps<typeof sliderVariants>