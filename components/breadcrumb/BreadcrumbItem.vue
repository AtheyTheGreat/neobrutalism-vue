<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  href?: string
  current?: boolean
}

withDefaults(defineProps<Props>(), {
  current: false,
})
</script>

<template>
  <li :class="cn('neobrutalism-breadcrumb-item', $attrs.class || '')">
    <a 
      v-if="!current && href"
      :class="cn('neobrutalism-breadcrumb-link no-underline hover:underline', $attrs.class || '')"
      :href="href"
    >
      <slot />
    </a>
    <span
      v-else
      :class="cn('neobrutalism-breadcrumb-current', { 'font-bold': current })"
      :aria-current="current ? 'page' : undefined"
    >
      <slot />
    </span>
    <span 
      v-if="!current"
      :class="cn('neobrutalism-breadcrumb-separator mx-2 text-current')"
      aria-hidden="true"
    >
      /
    </span>
  </li>
</template>