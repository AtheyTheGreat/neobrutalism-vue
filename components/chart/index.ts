import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Chart } from './Chart.vue'

export const chartVariants = cva(
  'neobrutalism-chart border-3 border-current rounded-none bg-white p-4',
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

export type ChartVariants = VariantProps<typeof chartVariants>