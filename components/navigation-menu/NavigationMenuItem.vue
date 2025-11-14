<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  href?: string
  active?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false,
  disabled: false,
})
</script>

<template>
  <li :class="cn('neobrutalism-navigation-menu-item', $attrs.class || '')">
    <a
      v-if="href"
      :class="cn(
        buttonVariants({ variant: 'outline', size: 'default' }),
        'neobrutalism-navigation-menu-link rounded-none border-0 font-bold',
        { 
          'bg-current text-white': active,
          'opacity-50 cursor-not-allowed': disabled 
        }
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
        'neobrutalism-navigation-menu-button rounded-none border-0 font-bold',
        { 
          'bg-current text-white': active,
          'opacity-50 cursor-not-allowed': disabled 
        }
      )"
      :disabled="disabled"
    >
      <slot />
    </button>
  </li>
</template>