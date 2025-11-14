import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Button } from './Button.vue'

export const buttonVariants = cva(
  'neobrutalism-button inline-flex items-center justify-center whitespace-nowrap font-bold uppercase tracking-wide transition-all duration-100 ease-in-out outline-none overflow-visible',
  {
    variants: {
      variant: {
        primary: 'neobrutalism-button-primary',
        secondary: 'neobrutalism-button-secondary', 
        success: 'neobrutalism-button-success',
        warning: 'neobrutalism-button-warning text-black',
        danger: 'neobrutalism-button-danger',
        outline: 'neobrutalism-button-outline',
      },
      size: {
        sm: 'neobrutalism-button-sm',
        default: 'neobrutalism-button',
        lg: 'neobrutalism-button-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
)

export type ButtonVariants = VariantProps<typeof buttonVariants>