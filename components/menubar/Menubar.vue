<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
  <nav :class="cn('neobrutalism-menubar border-3 border-current rounded-none bg-white', $attrs.class || '')">
    <ul :class="cn('neobrutalism-menubar-list flex items-center', $attrs.class || '')">
      <slot />
    </ul>
  </nav>
</template>