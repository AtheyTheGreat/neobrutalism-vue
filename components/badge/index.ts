import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Badge } from './Badge.vue'

export const badgeVariants = cva(
  'neobrutalism-base border-2 border-current shadow-[2px_2px_0px_0px_currentColor] inline-flex items-center rounded-none px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide',
  {
    variants: {
      variant: {
        default: 'bg-black text-white border-black',
        primary: 'bg-red-600 text-white border-red-600',
        secondary: 'bg-blue-600 text-white border-blue-600',
        success: 'bg-green-600 text-white border-green-600',
        warning: 'bg-yellow-500 text-black border-yellow-500',
        danger: 'bg-red-700 text-white border-red-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export type BadgeVariants = VariantProps<typeof badgeVariants>