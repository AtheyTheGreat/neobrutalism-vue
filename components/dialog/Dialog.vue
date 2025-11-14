<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  open?: boolean
}

withDefaults(defineProps<Props>(), {
  open: false,
})
</script>

<template>
  <div
    v-if="open"
    :class="cn('neobrutalism-dialog fixed inset-0 z-50 flex items-center justify-center p-4', $attrs.class || '')"
  >
    <div class="neobrutalism-dialog-overlay absolute inset-0 bg-black/30" @click="$emit('update:open', false)" />
    <div :class="cn('neobrutalism-dialog-content border-3 border-current bg-white relative', $attrs.class || '')">
      <div class="neobrutalism-dialog-header p-4 border-b-3 border-current">
        <slot name="header" />
        <button
          :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'absolute top-4 right-4')"
          @click="$emit('update:open', false)"
        >
          ✕
        </button>
      </div>
      <div class="neobrutalism-dialog-body p-4">
        <slot />
      </div>
      <div class="neobrutalism-dialog-footer p-4 border-t-3 border-current">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>