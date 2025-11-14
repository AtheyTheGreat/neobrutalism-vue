import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Table } from './Table.vue'
export { default as TableHeader } from './TableHeader.vue'
export { default as TableBody } from './TableBody.vue'
export { default as TableRow } from './TableRow.vue'
export { default as TableCell } from './TableCell.vue'
export { default as TableCaption } from './TableCaption.vue'

export const tableVariants = cva(
  'neobrutalism-table border-3 border-current bg-white',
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

export type TableVariants = VariantProps<typeof tableVariants>