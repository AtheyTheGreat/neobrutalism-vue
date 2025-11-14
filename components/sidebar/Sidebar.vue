<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  open?: boolean
  side?: 'left' | 'right'
  collapsible?: boolean
  collapsed?: boolean
}

withDefaults(defineProps<Props>(), {
  open: true,
  side: 'left',
  collapsible: false,
  collapsed: false,
})
</script>

<template>
  <div :class="cn('neobrutalism-sidebar relative', $attrs.class || '')">
    <div
      :class="cn(
        'neobrutalism-sidebar-content border-3 border-current bg-white fixed top-0 bottom-0 z-40 transition-all duration-300',
        { 
          'left-0 w-64': side === 'left' && !collapsed,
          'right-0 w-64': side === 'right' && !collapsed,
          'left-0 w-16': side === 'left' && collapsed,
          'right-0 w-16': side === 'right' && collapsed,
        },
        $attrs.class || ''
      )"
    >
      <div class="neobrutalism-sidebar-header p-4 border-b-3 border-current flex justify-between items-center">
        <slot name="header" v-if="!collapsed" />
        <div v-else class="text-center w-full">
          <slot name="collapsed-header" />
        </div>
        <button
          v-if="collapsible"
          :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }))"
          @click="$emit('update:collapsed', !collapsed)"
        >
          {{ collapsed ? '→' : '←' }}
        </button>
      </div>
      <div class="neobrutalism-sidebar-body p-4 overflow-y-auto">
        <slot v-if="!collapsed" />
        <div v-else class="flex flex-col items-center">
          <slot name="collapsed-content" />
        </div>
      </div>
      <div class="neobrutalism-sidebar-footer p-4 border-t-3 border-current">
        <slot name="footer" v-if="!collapsed" />
        <div v-else class="text-center">
          <slot name="collapsed-footer" />
        </div>
      </div>
    </div>
  </div>
</template>