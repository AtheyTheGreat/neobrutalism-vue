<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <tbody :class="cn('neobrutalism-table-body', $attrs.class || '')">
    <slot />
  </tbody>
</template>