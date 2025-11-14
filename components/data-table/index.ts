import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as DataTable } from './DataTable.vue'

export const dataTableVariants = cva(
  'neobrutalism-data-table border-3 border-current rounded-none bg-white',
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

export type DataTableVariants = VariantProps<typeof dataTableVariants>