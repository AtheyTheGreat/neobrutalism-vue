import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Sonner } from './Sonner.vue'

export const sonnerVariants = cva(
  'neobrutalism-sonner border-3 border-current bg-white p-4 max-w-sm',
  {
    variants: {
      variant: {
        default: '',
        success: 'neobrutalism-sonner-success',
        error: 'neobrutalism-sonner-error',
        warning: 'neobrutalism-sonner-warning',
        info: 'neobrutalism-sonner-info',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export type SonnerVariants = VariantProps<typeof sonnerVariants>