import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Avatar } from './Avatar.vue'

export const avatarVariants = cva(
  'neobrutalism-base border-3 border-current rounded-none shadow-[4px_4px_0px_0px_currentColor] size-10 flex-shrink-0 overflow-hidden',
  {
    variants: {
      size: {
        sm: 'size-8 text-xs',
        default: 'size-10 text-sm',
        lg: 'size-12 text-base',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
)

export type AvatarVariants = VariantProps<typeof avatarVariants>