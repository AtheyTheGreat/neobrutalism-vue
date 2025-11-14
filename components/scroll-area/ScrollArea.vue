<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  orientation?: 'vertical' | 'horizontal'
}

withDefaults(defineProps<Props>(), {
  orientation: 'vertical',
})
</script>

<template>
  <div :class="cn('neobrutalism-scroll-area border-3 border-current rounded-none', $attrs.class || '')">
    <div 
      :class="cn(
        'neobrutalism-scroll-area-viewport overflow-auto',
        { 
          'h-64': orientation === 'vertical', 
          'max-h-64': orientation === 'vertical',
          'max-w-full': orientation === 'horizontal',
        },
        $attrs.class || ''
      )"
    >
      <slot />
    </div>
    <div 
      v-if="orientation === 'vertical'"
      :class="cn('neobrutalism-scroll-area-scrollbar opacity-0 transition-opacity duration-200 hover:opacity-100 w-2 ml-1', $attrs.class || '')"
    >
      <div class="neobrutalism-scroll-area-thumb bg-current h-full w-full rounded-full" />
    </div>
    <div 
      v-if="orientation === 'horizontal'"
      :class="cn('neobrutalism-scroll-area-scrollbar opacity-0 transition-opacity duration-200 hover:opacity-100 h-2 mt-1', $attrs.class || '')"
    >
      <div class="neobrutalism-scroll-area-thumb bg-current h-full w-full rounded-full" />
    </div>
  </div>
</template>