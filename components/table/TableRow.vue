<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <tr :class="cn('neobrutalism-table-row border-b-3 border-current last:border-b-0', $attrs.class || '')">
    <slot />
  </tr>
</template>