<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <nav :class="cn('neobrutalism-breadcrumb', $attrs.class || '')" aria-label="breadcrumb">
    <ol :class="cn('neobrutalism-breadcrumb-list flex items-center flex-wrap gap-2 p-2', $attrs.class || '')">
      <slot />
    </ol>
  </nav>
</template>

<script lang="ts">
import { type PropType } from 'vue'

export interface BreadcrumbItem {
  href?: string
  label: string
  current?: boolean
}

export default {
  props: {
    items: {
      type: Array as PropType<BreadcrumbItem[]>,
      default: () => [],
    },
  },
}
</script>