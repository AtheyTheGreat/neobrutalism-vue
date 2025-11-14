<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  href?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
})
</script>

<template>
  <li :class="cn('neobrutalism-menubar-item relative', $attrs.class || '')">
    <a
      v-if="href"
      :class="cn(
        buttonVariants({ variant: 'outline', size: 'default' }),
        'neobrutalism-menubar-link rounded-none border-0 font-bold',
        { 'opacity-50 cursor-not-allowed': disabled }
      )"
      :href="href"
      :disabled="disabled"
    >
      <slot />
    </a>
    <button
      v-else
      :class="cn(
        buttonVariants({ variant: 'outline', size: 'default' }),
        'neobrutalism-menubar-button rounded-none border-0 font-bold w-full text-left',
        { 'opacity-50 cursor-not-allowed': disabled }
      )"
      :disabled="disabled"
    >
      <slot />
    </button>
  </li>
</template>