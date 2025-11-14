import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Menubar } from './Menubar.vue'
export { default as MenuItem } from './MenuItem.vue'

export const menubarVariants = cva(
  'neobrutalism-menubar border-3 border-current rounded-none bg-white',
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

export type MenubarVariants = VariantProps<typeof menubarVariants>