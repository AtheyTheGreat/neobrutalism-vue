<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  animation?: 'pulse' | 'none'
}

withDefaults(defineProps<Props>(), {
  animation: 'pulse',
})
</script>

<template>
  <div 
    :class="cn(
      'neobrutalism-skeleton border-3 border-current bg-gray-300',
      { 'animate-pulse': animation === 'pulse' },
      $attrs.class || ''
    )"
  />
</template>