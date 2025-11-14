<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  orientation?: 'horizontal' | 'vertical'
}

withDefaults(defineProps<Props>(), {
  orientation: 'horizontal',
})
</script>

<template>
  <nav :class="cn('neobrutalism-navigation-menu', $attrs.class || '')">
    <ul 
      :class="cn(
        'neobrutalism-navigation-menu-list',
        { 
          'flex': orientation === 'horizontal',
          'flex-col': orientation === 'vertical',
        },
        $attrs.class || ''
      )"
    >
      <slot />
    </ul>
  </nav>
</template>