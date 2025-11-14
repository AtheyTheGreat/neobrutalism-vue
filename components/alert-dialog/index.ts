import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as AlertDialog } from './AlertDialog.vue'

export const alertDialogVariants = cva(
  'neobrutalism-alert-dialog border-3 border-current rounded-none bg-white',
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

export type AlertDialogVariants = VariantProps<typeof alertDialogVariants>