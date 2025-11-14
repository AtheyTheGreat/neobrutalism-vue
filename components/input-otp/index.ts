import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as InputOtp } from './InputOtp.vue'

export const inputOtpVariants = cva(
  'neobrutalism-input-otp flex gap-2',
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

export type InputOtpVariants = VariantProps<typeof inputOtpVariants>