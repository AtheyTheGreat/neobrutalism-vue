import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as DatePicker } from './DatePicker.vue'

export const datePickerVariants = cva(
  'neobrutalism-date-picker border-3 border-current rounded-none bg-white',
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

export type DatePickerVariants = VariantProps<typeof datePickerVariants>