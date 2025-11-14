import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as NavigationMenu } from './NavigationMenu.vue'
export { default as NavigationMenuItem } from './NavigationMenuItem.vue'

export const navigationMenuVariants = cva(
  'neobrutalism-navigation-menu border-3 border-current rounded-none bg-white',
  {
    variants: {
      variant: {
        default: '',
      },
      orientation: {
        horizontal: 'flex',
        vertical: 'flex-col',
      }
    },
    defaultVariants: {
      variant: 'default',
      orientation: 'horizontal',
    },
  }
)

export type NavigationMenuVariants = VariantProps<typeof navigationMenuVariants>