import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as ContextMenu } from './ContextMenu.vue'

export const contextMenuVariants = cva(
  'neobrutalism-context-menu border-3 border-current rounded-none bg-white',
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

export type ContextMenuVariants = VariantProps<typeof contextMenuVariants>