<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  open?: boolean
  side?: 'left' | 'right' | 'top' | 'bottom'
}

withDefaults(defineProps<Props>(), {
  open: false,
  side: 'right',
})
</script>

<template>
  <div>
    <div
      v-if="open"
      :class="cn('neobrutalism-drawer fixed inset-0 z-50', $attrs.class || '')"
    >
      <div 
        :class="cn('neobrutalism-drawer-overlay absolute inset-0 bg-black/30', { 'hidden': !open })"
        @click="$emit('update:open', false)"
      />
      <div
        :class="cn(
          'neobrutalism-drawer-content border-3 border-current bg-white absolute',
          { 
            'right-0 top-0 h-full': side === 'right',
            'left-0 top-0 h-full': side === 'left',
            'left-0 top-0 w-full': side === 'top',
            'left-0 bottom-0 w-full': side === 'bottom',
          },
          $attrs.class || ''
        )"
      >
        <div class="neobrutalism-drawer-header p-4 border-b-3 border-current flex justify-between items-center">
          <slot name="header" />
          <button
            :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }))"
            @click="$emit('update:open', false)"
          >
            ✕
          </button>
        </div>
        <div class="neobrutalism-drawer-body p-4">
          <slot />
        </div>
        <div class="neobrutalism-drawer-footer p-4 border-t-3 border-current">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </div>
</template>