import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Dialog } from './Dialog.vue'

export const dialogVariants = cva(
  'neobrutalism-dialog border-3 border-current bg-white',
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

export type DialogVariants = VariantProps<typeof dialogVariants>