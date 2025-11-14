<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  currentIndex?: number
  totalItems?: number
}

withDefaults(defineProps<Props>(), {
  currentIndex: 0,
  totalItems: 0,
})
</script>

<template>
  <div :class="cn('neobrutalism-carousel relative overflow-hidden w-full', $attrs.class || '')">
    <div class="neobrutalism-carousel-container flex transition-transform duration-300 ease-in-out">
      <slot />
    </div>
    
    <div class="neobrutalism-carousel-controls absolute bottom-4 left-0 right-0 flex justify-center gap-2">
      <button
        :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'neobrutalism-carousel-prev')"
        @click="$emit('prev')"
      >
        &lt;
      </button>
      
      <div class="neobrutalism-carousel-indicators flex gap-2">
        <button
          v-for="n in totalItems"
          :key="n"
          :class="cn(
            'neobrutalism-carousel-indicator w-3 h-3 border-2 border-current',
            { 'bg-current': n - 1 === currentIndex }
          )"
          :aria-label="`Go to slide ${n}`"
          @click="$emit('goToSlide', n - 1)"
        />
      </div>
      
      <button
        :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'neobrutalism-carousel-next')"
        @click="$emit('next')"
      >
        &gt;
      </button>
    </div>
  </div>
</template>