<script setup lang="ts">
import { cn } from '../../lib/utils'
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
  <div :class="cn('neobrutalism-dropdown-menu relative inline-block', $attrs.class || '')">
    <div class="neobrutalism-dropdown-menu-trigger">
      <slot name="trigger" />
    </div>
    <div
      v-if="open"
      :class="cn('neobrutalism-dropdown-menu-content border-3 border-current bg-white absolute z-50 mt-1 min-w-48', $attrs.class || '')"
    >
      <slot name="content" />
    </div>
  </div>
</template>