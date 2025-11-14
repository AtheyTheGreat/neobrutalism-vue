<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  open?: boolean
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
}

withDefaults(defineProps<Props>(), {
  open: false,
  side: 'bottom',
  align: 'center',
})
</script>

<template>
  <div :class="cn('neobrutalism-hover-card relative inline-block', $attrs.class || '')">
    <div class="neobrutalism-hover-card-trigger">
      <slot name="trigger" />
    </div>
    <div
      v-if="open"
      :class="cn(
        'neobrutalism-hover-card-content border-3 border-current bg-white absolute z-50',
        `origin-${side}`,
        { 
          'top-0 left-full ml-2': side === 'right',
          'top-0 right-full mr-2': side === 'left',
          'left-0 bottom-full mb-2': side === 'top',
          'left-0 top-full mt-2': side === 'bottom',
        },
        $attrs.class || ''
      )"
    >
      <slot name="content" />
    </div>
  </div>
</template>