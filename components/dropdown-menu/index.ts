import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as DropdownMenu } from './DropdownMenu.vue'
export { default as DropdownMenuItem } from './DropdownMenuItem.vue'

export const dropdownMenuVariants = cva(
  'neobrutalism-dropdown-menu border-3 border-current bg-white',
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

export type DropdownMenuVariants = VariantProps<typeof dropdownMenuVariants>