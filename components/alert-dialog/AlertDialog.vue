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
    :class="cn('neobrutalism-alert-dialog fixed inset-0 z-50 flex items-center justify-center p-4', $attrs.class || '')"
  >
    <div class="neobrutalism-alert-dialog-overlay absolute inset-0 bg-black/30" @click="$emit('update:open', false)" />
    <div :class="cn('neobrutalism-alert-dialog-content relative bg-white z-10', $attrs.class || '')">
      <div class="neobrutalism-alert-dialog-header p-4">
        <slot name="title">
          <h3 class="neobrutalism-alert-dialog-title font-bold text-lg">Alert</h3>
        </slot>
        <slot name="description">
          <p class="neobrutalism-alert-dialog-description mt-2">Are you sure you want to continue?</p>
        </slot>
      </div>
      <div class="neobrutalism-alert-dialog-footer p-4 flex justify-end gap-2">
        <slot name="footer">
          <button
            :class="cn(buttonVariants({ variant: 'outline' }))"
            @click="$emit('update:open', false)"
          >
            Cancel
          </button>
          <button
            :class="cn(buttonVariants({ variant: 'danger' }))"
            @click="$emit('confirm')"
          >
            Confirm
          </button>
        </slot>
      </div>
    </div>
  </div>
</template>