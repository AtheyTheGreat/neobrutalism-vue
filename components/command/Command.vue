<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface CommandItem {
  value: string
  label: string
  disabled?: boolean
}

interface Props {
  class?: HTMLAttributes['class']
  open?: boolean
  filter?: string
  items?: CommandItem[]
}

withDefaults(defineProps<Props>(), {
  open: false,
  filter: '',
  items: () => [],
})
</script>

<template>
  <div v-if="open" :class="cn('neobrutalism-command fixed inset-0 z-50 flex items-start justify-center pt-20', $attrs.class || '')">
    <div class="neobrutalism-command-overlay absolute inset-0 bg-black/30" @click="$emit('update:open', false)" />
    <div :class="cn('neobrutalism-command-content border-3 border-current rounded-none bg-white w-full max-w-md mx-4 relative', $attrs.class || '')">
      <div class="neobrutalism-command-input-container p-3 border-b-3 border-current">
        <input
          :class="cn('neobrutalism-command-input w-full p-2 border-3 border-current rounded-none outline-none')"
          :placeholder="placeholder || 'Type a command...'"
          :value="filter"
          @input="$emit('update:filter', ($event.target as HTMLInputElement).value)"
        />
      </div>
      <div :class="cn('neobrutalism-command-list max-h-60 overflow-y-auto')">
        <div
          v-for="item in items"
          :key="item.value"
          :class="cn(
            'neobrutalism-command-item p-3 cursor-pointer flex items-center gap-2',
            { 'opacity-50 cursor-not-allowed': item.disabled }
          )"
          :disabled="item.disabled"
          @click="!item.disabled && $emit('select', item)"
        >
          <slot name="item" :item="item">
            {{ item.label }}
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>