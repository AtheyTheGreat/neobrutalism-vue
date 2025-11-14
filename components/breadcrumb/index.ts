import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Breadcrumb } from './Breadcrumb.vue'
export { default as BreadcrumbItem } from './BreadcrumbItem.vue'

export const breadcrumbVariants = cva(
  'neobrutalism-breadcrumb flex items-center',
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

export type BreadcrumbVariants = VariantProps<typeof breadcrumbVariants>