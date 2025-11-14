<script setup lang="ts">
import { cn } from '../../lib/utils'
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
  <div :class="cn('neobrutalism-collapsible w-full', $attrs.class || '')">
    <div class="neobrutalism-collapsible-item">
      <button
        :class="cn(
          'neobrutalism-collapsible-trigger border-3 border-current rounded-none bg-transparent w-full p-3 font-bold flex justify-between items-center',
          $attrs.class || ''
        )"
        type="button"
        @click="$emit('update:opened', !opened)"
      >
        <slot name="trigger" />
        <span class="ml-2 transform transition-transform duration-200" :class="{ 'rotate-180': opened }">
          <svg
            class="w-5 h-5"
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
        v-show="opened"
        :class="cn('neobrutalism-collapsible-content border-3 border-current rounded-none border-t-0 p-4 bg-white')"
      >
        <slot name="content" />
      </div>
    </div>
  </div>
</template>