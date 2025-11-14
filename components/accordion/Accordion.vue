<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  opened?: boolean
}

withDefaults(defineProps<Props>(), {
  opened: false,
})
</script>

<template>
  <div :class="cn('neobrutalism-accordion border-3 border-current rounded-none p-0 w-full', $attrs.class || '')">
    <div class="neobrutalism-accordion-item">
      <button
        :class="cn(
          buttonVariants({ variant: 'outline', size: 'default' }),
          'neobrutalism-accordion-trigger w-full justify-between p-4 rounded-none border-0 border-b-3 border-current font-bold',
        )"
        type="button"
      >
        <slot name="trigger" />
        <span class="ml-2">
          <svg
            :class="cn('w-5 h-5 transition-transform duration-200', { 'rotate-180': opened })"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        v-if="opened"
        :class="cn('neobrutalism-accordion-content p-4 transition-all duration-200 ease-in-out')"
      >
        <slot name="content" />
      </div>
    </div>
  </div>
</template>