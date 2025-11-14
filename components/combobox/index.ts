import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Combobox } from './Combobox.vue'

export const comboboxVariants = cva(
  'neobrutalism-combobox border-3 border-current rounded-none bg-white',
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

export type ComboboxVariants = VariantProps<typeof comboboxVariants>