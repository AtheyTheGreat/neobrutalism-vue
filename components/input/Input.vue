<script setup lang="ts">
import { cn } from '../lib/utils'
import { inputVariants } from '.'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  placeholder?: string
  type?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
})
</script>

<template>
  <input 
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="cn(inputVariants(), $attrs.class || '')"
  />
</template>