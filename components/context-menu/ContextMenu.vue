<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface ContextMenuItem {
  label: string
  disabled?: boolean
  onClick?: () => void
}

interface Props {
  class?: HTMLAttributes['class']
  open?: boolean
  items?: ContextMenuItem[]
  x?: number
  y?: number
}

withDefaults(defineProps<Props>(), {
  open: false,
  items: () => [],
  x: 0,
  y: 0,
})
</script>

<template>
  <div
    v-if="open"
    :class="cn('neobrutalism-context-menu fixed z-50', $attrs.class || '')"
    :style="{ left: x + 'px', top: y + 'px' }"
  >
    <div :class="cn('neobrutalism-context-menu-content border-3 border-current rounded-none bg-white min-w-48', $attrs.class || '')">
      <div
        v-for="(item, index) in items"
        :key="index"
        :class="cn(
          'neobrutalism-context-menu-item p-3 cursor-pointer flex items-center gap-2 border-b-3 border-current last:border-b-0',
          { 'opacity-50 cursor-not-allowed': item.disabled }
        )"
        :disabled="item.disabled"
        @click="!item.disabled && item.onClick && item.onClick()"
      >
        <slot name="item" :item="item" :index="index">
          {{ item.label }}
        </slot>
      </div>
    </div>
  </div>
</template>