import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Switch } from './Switch.vue'

export const switchVariants = cva(
  'neobrutalism-base border-3 border-current rounded-none shadow-[4px_4px_0px_0px_currentColor] relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full border data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-white transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-current focus:ring-offset-2',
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

export type SwitchVariants = VariantProps<typeof switchVariants>