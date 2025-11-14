<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  value?: number
  max?: number
}

withDefaults(defineProps<Props>(), {
  value: 0,
  max: 100,
})
</script>

<template>
  <div :class="cn('neobrutalism-progress border-3 border-current rounded-none bg-white h-4 overflow-hidden', $attrs.class || '')">
    <div
      :class="cn('neobrutalism-progress-indicator bg-current h-full transition-all duration-300 ease-out')"
      :style="{ width: `${(value / max) * 100}%` }"
    />
  </div>
</template>