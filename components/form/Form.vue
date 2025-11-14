<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <form :class="cn('neobrutalism-form', $attrs.class || '')">
    <slot />
  </form>
</template>

<script lang="ts">
export interface FormFieldContext {
  id: string
}

export interface FormItemContext {
  id: string
}
</script>