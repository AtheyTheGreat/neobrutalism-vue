<script setup lang="ts">
import { cn } from '../lib/utils'
import { badgeVariants } from '.'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
})
</script>

<template>
  <span :class="cn(badgeVariants({ variant }), $attrs.class || '')">
    <slot />
  </span>
</template>