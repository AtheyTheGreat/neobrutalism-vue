<script setup lang="ts">
import { cn } from '../lib/utils'
import { alertVariants } from '.'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  variant?: 'info' | 'success' | 'warning' | 'error'
}

withDefaults(defineProps<Props>(), {
  variant: 'info',
})
</script>

<template>
  <div :class="cn(alertVariants({ variant }), $attrs.class || '')">
    <slot />
  </div>
</template>