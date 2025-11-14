<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <div class="neobrutalism-table-container">
    <table :class="cn('neobrutalism-table w-full border-collapse', $attrs.class || '')">
      <slot />
    </table>
  </div>
</template>