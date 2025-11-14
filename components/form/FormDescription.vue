<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <p :class="cn('neobrutalism-form-description text-sm mt-1', $attrs.class || '')">
    <slot />
  </p>
</template>