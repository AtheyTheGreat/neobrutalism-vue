<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <div :class="cn('neobrutalism-chart border-3 border-current rounded-none bg-white p-4', $attrs.class || '')">
    <div class="neobrutalism-chart-container">
      <slot />
    </div>
  </div>
</template>