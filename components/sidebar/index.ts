import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Sidebar } from './Sidebar.vue'

export const sidebarVariants = cva(
  'neobrutalism-sidebar border-3 border-current bg-white fixed top-0 bottom-0 z-40 transition-all duration-300',
  {
    variants: {
      variant: {
        default: '',
      },
      side: {
        left: 'left-0',
        right: 'right-0',
      }
    },
    defaultVariants: {
      variant: 'default',
      side: 'left',
    },
  }
)

export type SidebarVariants = VariantProps<typeof sidebarVariants>