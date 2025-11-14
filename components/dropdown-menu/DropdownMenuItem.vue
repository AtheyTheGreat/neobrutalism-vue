<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
})
</script>

<template>
  <div
    :class="cn(
      'neobrutalism-dropdown-menu-item p-3 cursor-pointer hover:bg-gray-100 border-b-3 border-current last:border-b-0',
      { 'opacity-50 cursor-not-allowed': disabled },
      $attrs.class || ''
    )"
  >
    <slot />
  </div>
</template>