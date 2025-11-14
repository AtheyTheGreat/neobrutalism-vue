<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  direction?: 'horizontal' | 'vertical'
  defaultSize?: number
  minSize?: number
  maxSize?: number
}

withDefaults(defineProps<Props>(), {
  direction: 'horizontal',
  defaultSize: 50,
  minSize: 10,
  maxSize: 90,
})

const emit = defineEmits(['resize'])

// The actual implementation would require more complex logic for drag handling
// This is a simplified version
</script>

<template>
  <div :class="cn('neobrutalism-resizable group', $attrs.class || '')">
    <div
      :class="cn(
        'neobrutalism-resizable-panel',
        { 
          'w-full h-full': direction === 'horizontal',
          'w-full h-full': direction === 'vertical',
        },
        $attrs.class || ''
      )"
      :style="direction === 'horizontal' ? { width: defaultSize + '%' } : { height: defaultSize + '%' }"
    >
      <slot name="first" />
    </div>
    <div
      :class="cn(
        'neobrutalism-resizable-trigger cursor-col-resize border-3 border-current bg-white',
        { 
          'w-3 h-full -ml-1.5': direction === 'horizontal',
          'h-3 w-full -mt-1.5': direction === 'vertical',
        },
        $attrs.class || ''
      )"
    >
      <div class="flex items-center justify-center h-full w-full">
        <div class="w-1 h-8 border-2 border-current bg-current" />
      </div>
    </div>
    <div
      :class="cn(
        'neobrutalism-resizable-panel',
        { 
          'w-full h-full': direction === 'horizontal',
          'w-full h-full': direction === 'vertical',
        },
        $attrs.class || ''
      )"
      :style="direction === 'horizontal' ? { width: (100 - defaultSize) + '%' } : { height: (100 - defaultSize) + '%' }"
    >
      <slot name="second" />
    </div>
  </div>
</template>