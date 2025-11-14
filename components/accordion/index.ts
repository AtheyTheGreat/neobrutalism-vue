import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Accordion } from './Accordion.vue'

export const accordionVariants = cva(
  'neobrutalism-accordion border-3 border-current rounded-none p-0 w-full',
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

export type AccordionVariants = VariantProps<typeof accordionVariants>