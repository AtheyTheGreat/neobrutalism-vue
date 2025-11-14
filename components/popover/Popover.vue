<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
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
  <div :class="cn('neobrutalism-popover relative inline-block', $attrs.class || '')">
    <div class="neobrutalism-popover-trigger">
      <slot name="trigger" />
    </div>
    <div
      v-if="open"
      :class="cn(
        'neobrutalism-popover-content border-3 border-current bg-white absolute z-50 p-4 min-w-48',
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
      <div class="neobrutalism-popover-arrow absolute w-4 h-4 bg-white border-3 border-current transform rotate-45" 
           :class="{
             'left-0 -translate-y-1/2 translate-x-1/2': side === 'right',
             'right-0 -translate-y-1/2 -translate-x-1/2': side === 'left',
             'top-0 translate-x-1/2 -translate-y-1/2': side === 'bottom',
             'bottom-0 translate-x-1/2 translate-y-1/2': side === 'top',
           }"
      />
    </div>
  </div>
</template>