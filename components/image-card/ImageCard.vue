<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  src?: string
  alt?: string
  caption?: string
}

defineProps<Props>()
</script>

<template>
  <div :class="cn('neobrutalism-image-card border-3 border-current rounded-none bg-white overflow-hidden', $attrs.class || '')">
    <img 
      v-if="src" 
      :src="src" 
      :alt="alt || ''"
      :class="cn('neobrutalism-image-card-image w-full object-cover', $attrs.class || '')"
    />
    <div v-if="caption" :class="cn('neobrutalism-image-card-caption p-3 border-t-3 border-current', $attrs.class || '')">
      {{ caption }}
    </div>
    <div v-else :class="cn('neobrutalism-image-card-content p-3', $attrs.class || '')">
      <slot />
    </div>
  </div>
</template>