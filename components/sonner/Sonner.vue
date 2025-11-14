<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  open?: boolean
  type?: 'default' | 'success' | 'error' | 'warning' | 'info'
  title?: string
  description?: string
  duration?: number
}

withDefaults(defineProps<Props>(), {
  open: false,
  type: 'default',
  duration: 4000,
})
</script>

<template>
  <div
    v-if="open"
    :class="cn(
      'neobrutalism-sonner fixed top-4 right-4 z-50 border-3 border-current bg-white p-4 max-w-sm',
      { 
        'neobrutalism-sonner-success': type === 'success',
        'neobrutalism-sonner-error': type === 'error',
        'neobrutalism-sonner-warning': type === 'warning',
        'neobrutalism-sonner-info': type === 'info',
      },
      $attrs.class || ''
    )"
  >
    <div class="neobrutalism-sonner-header flex items-start gap-3">
      <div :class="cn('neobrutalism-sonner-icon w-6 h-6 flex items-center justify-center', 
                    { 
                      'text-green-600': type === 'success',
                      'text-red-600': type === 'error',
                      'text-yellow-500': type === 'warning',
                      'text-blue-500': type === 'info',
                    })">
        <svg v-if="type === 'success'" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 13l4 4L19 7"></path>
        </svg>
        <svg v-else-if="type === 'error'" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 18L18 6M6 6l12 12"></path>
        </svg>
        <svg v-else-if="type === 'warning'" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
        </svg>
        <svg v-else-if="type === 'info'" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <svg v-else fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <div class="neobrutalism-sonner-content flex-1 min-w-0">
        <div v-if="title" class="neobrutalism-sonner-title font-bold">{{ title }}</div>
        <div v-if="description" class="neobrutalism-sonner-description mt-1 text-sm">{{ description }}</div>
      </div>
    </div>
    <div class="neobrutalism-sonner-progress mt-3 h-1 w-full bg-current overflow-hidden">
      <div class="neobrutalism-sonner-progress-bar h-full bg-current animate-pulse" :style="{ width: '100%' }" />
    </div>
  </div>
</template>