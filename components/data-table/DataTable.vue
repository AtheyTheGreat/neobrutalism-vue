<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Column {
  key: string
  title: string
  sortable?: boolean
}

interface Props {
  class?: HTMLAttributes['class']
  data?: Record<string, any>[]
  columns?: Column[]
  striped?: boolean
}

withDefaults(defineProps<Props>(), {
  data: () => [],
  columns: () => [],
  striped: false,
})
</script>

<template>
  <div :class="cn('neobrutalism-data-table overflow-x-auto', $attrs.class || '')">
    <table :class="cn('neobrutalism-table w-full border-collapse', $attrs.class || '')">
      <thead>
        <tr :class="cn('neobrutalism-table-header-row border-b-3 border-current')">
          <th
            v-for="col in columns"
            :key="col.key"
            :class="cn(
              'neobrutalism-table-header p-3 text-left font-bold border-r-3 border-current last:border-r-0',
              { 'cursor-pointer hover:bg-gray-100': col.sortable }
            )"
          >
            {{ col.title }}
            <span v-if="col.sortable" class="ml-1">↕</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, index) in data"
          :key="index"
          :class="cn(
            'neobrutalism-table-row',
            { 'bg-gray-100': striped && index % 2 === 0 }
          )"
        >
          <td
            v-for="col in columns"
            :key="col.key"
            :class="cn('neobrutalism-table-cell p-3 border-r-3 border-current last:border-r-0')"
          >
            {{ row[col.key] }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>