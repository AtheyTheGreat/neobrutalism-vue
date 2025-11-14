import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Alert } from './Alert.vue'

export const alertVariants = cva(
  'neobrutalism-alert flex items-start gap-3 border-3 border-current rounded-none shadow-[4px_4px_0px_0px_currentColor] p-4',
  {
    variants: {
      variant: {
        info: 'neobrutalism-alert-info',
        success: 'neobrutalism-alert-success',
        warning: 'neobrutalism-alert-warning',
        error: 'neobrutalism-alert-error',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
)

export type AlertVariants = VariantProps<typeof alertVariants>