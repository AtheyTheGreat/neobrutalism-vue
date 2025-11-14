import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Calendar } from './Calendar.vue'

export const calendarVariants = cva(
  'neobrutalism-calendar border-3 border-current rounded-none bg-white',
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

export type CalendarVariants = VariantProps<typeof calendarVariants>