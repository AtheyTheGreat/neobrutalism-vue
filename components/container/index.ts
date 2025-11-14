import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Container } from './Container.vue'

export const containerVariants = cva(
  'mx-auto w-full p-4',
  {
    variants: {
      variant: {
        default: '',
        bordered: 'neobrutalism-base border-2 border-current shadow-[4px_4px_0px_0px_currentColor] rounded-none',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export type ContainerVariants = VariantProps<typeof containerVariants>