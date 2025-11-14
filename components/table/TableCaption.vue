<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <caption :class="cn('neobrutalism-table-caption mt-4 text-sm text-center', $attrs.class || '')">
    <slot />
  </caption>
</template>