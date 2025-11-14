<script setup lang="ts">
import { cn } from '../lib/utils'
import { avatarVariants } from '.'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  src?: string
  alt?: string
  fallback?: string
}

defineProps<Props>()
</script>

<template>
  <div :class="cn(avatarVariants(), $attrs.class || '')">
    <img 
      v-if="src" 
      :src="src" 
      :alt="alt" 
      class="size-full object-cover rounded-none"
    />
    <span 
      v-else 
      class="size-full flex items-center justify-center font-bold text-white bg-current"
    >
      {{ fallback }}
    </span>
  </div>
</template>