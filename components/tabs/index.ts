import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Tabs } from './Tabs.vue'

export const tabsVariants = cva(
  'neobrutalism-tabs',
  {
    variants: {
      variant: {
        default: '',
      },
      orientation: {
        horizontal: 'flex-row',
        vertical: 'flex-col',
      }
    },
    defaultVariants: {
      variant: 'default',
      orientation: 'horizontal',
    },
  }
)

export type TabsVariants = VariantProps<typeof tabsVariants>