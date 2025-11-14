<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  for?: string
}

defineProps<Props>()
</script>

<template>
  <label :class="cn('neobrutalism-form-label font-bold mb-1 block', $attrs.class || '')" :for="for">
    <slot />
  </label>
</template>