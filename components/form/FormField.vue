<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  name?: string
}

defineProps<Props>()
</script>

<template>
  <div :class="cn('neobrutalism-form-field', $attrs.class || '')">
    <slot />
  </div>
</template>