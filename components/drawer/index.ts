import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Drawer } from './Drawer.vue'

export const drawerVariants = cva(
  'neobrutalism-drawer border-3 border-current bg-white',
  {
    variants: {
      variant: {
        default: '',
      },
      side: {
        left: 'left-0 top-0 h-full',
        right: 'right-0 top-0 h-full',
        top: 'left-0 top-0 w-full',
        bottom: 'left-0 bottom-0 w-full',
      }
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export type DrawerVariants = VariantProps<typeof drawerVariants>