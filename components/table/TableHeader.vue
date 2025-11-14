<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <thead :class="cn('neobrutalism-table-header border-b-3 border-current', $attrs.class || '')">
    <slot />
  </thead>
</template>