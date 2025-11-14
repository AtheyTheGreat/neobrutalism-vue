<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  error?: boolean
}

withDefaults(defineProps<Props>(), {
  error: false,
})
</script>

<template>
  <p :class="cn('neobrutalism-form-message text-sm mt-1', { 'text-red-600': error }, $attrs.class || '')">
    <slot />
  </p>
</template>