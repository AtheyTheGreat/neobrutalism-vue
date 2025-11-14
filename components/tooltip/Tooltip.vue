<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  open?: boolean
  side?: 'top' | 'right' | 'bottom' | 'left'
  content?: string
}

withDefaults(defineProps<Props>(), {
  open: false,
  side: 'top',
  content: '',
})
</script>

<template>
  <div :class="cn('neobrutalism-tooltip relative inline-block', $attrs.class || '')">
    <div class="neobrutalism-tooltip-trigger">
      <slot />
    </div>
    <div
      v-if="open"
      :class="cn(
        'neobrutalism-tooltip-content border-3 border-current bg-white absolute z-50 px-3 py-2 text-sm font-bold whitespace-nowrap',
        { 
          'bottom-full left-1/2 transform -translate-x-1/2 mb-2': side === 'top',
          'top-1/2 left-full ml-2 transform -translate-y-1/2': side === 'right',
          'top-full left-1/2 transform -translate-x-1/2 mt-2': side === 'bottom',
          'top-1/2 right-full mr-2 transform -translate-y-1/2': side === 'left',
        },
        $attrs.class || ''
      )"
    >
      {{ content }}
      <div 
        :class="cn(
          'neobrutalism-tooltip-arrow absolute w-3 h-3 bg-white border-3 border-current transform rotate-45',
          {
            'top-full left-1/2 transform -translate-x-1/2 -translate-y-1/2': side === 'top',
            'left-0 top-1/2 transform -translate-y-1/2 translate-x-1/2': side === 'right',
            'bottom-full left-1/2 transform -translate-x-1/2 translate-y-1/2': side === 'bottom',
            'right-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2': side === 'left',
          }
        )"
      />
    </div>
  </div>
</template>