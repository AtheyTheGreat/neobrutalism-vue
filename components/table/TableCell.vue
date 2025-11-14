<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <td :class="cn('neobrutalism-table-cell p-3', $attrs.class || '')">
    <slot />
  </td>
</template>