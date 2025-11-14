<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  direction?: 'left' | 'right' | 'up' | 'down'
  speed?: 'slow' | 'normal' | 'fast'
  pauseOnHover?: boolean
}

withDefaults(defineProps<Props>(), {
  direction: 'left',
  speed: 'normal',
  pauseOnHover: true,
})
</script>

<template>
  <div 
    :class="cn(
      'neobrutalism-marquee overflow-hidden whitespace-nowrap',
      { 
        'animate-marquee-left': direction === 'left',
        'animate-marquee-right': direction === 'right',
        'animate-marquee-up': direction === 'up',
        'animate-marquee-down': direction === 'down',
        'hover:pause': pauseOnHover,
      },
      { 
        'animate-duration-[40s]': speed === 'slow',
        'animate-duration-[20s]': speed === 'normal',
        'animate-duration-[10s]': speed === 'fast',
      },
      $attrs.class || ''
    )"
  >
    <div :class="cn('neobrutalism-marquee-content inline-block', $attrs.class || '')">
      <slot />
    </div>
    <!-- Duplicate content for seamless looping -->
    <div :class="cn('neobrutalism-marquee-content inline-block ml-4', $attrs.class || '')">
      <slot />
    </div>
  </div>
</template>