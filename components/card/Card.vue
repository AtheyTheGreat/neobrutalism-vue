<script setup lang="ts">
import { cn } from '../lib/utils'
import { cardVariants } from '.'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <div :class="cn(cardVariants(), $attrs.class || '')">
    <slot />
  </div>
</template>