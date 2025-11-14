import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Command } from './Command.vue'

export const commandVariants = cva(
  'neobrutalism-command border-3 border-current rounded-none bg-white',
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

export type CommandVariants = VariantProps<typeof commandVariants>