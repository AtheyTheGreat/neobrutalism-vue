<script setup lang="ts">
import { cn } from '../lib/utils'
import { containerVariants } from '.'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  variant?: 'default' | 'bordered'
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
})
</script>

<template>
  <div :class="cn(containerVariants({ variant }), $attrs.class || '')">
    <slot />
  </div>
</template>