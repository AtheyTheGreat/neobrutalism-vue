<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  placeholder?: string
  disabled?: boolean
  rows?: number
  modelValue?: string
}

withDefaults(defineProps<Props>(), {
  disabled: false,
  rows: 3,
  modelValue: '',
})

const emit = defineEmits(['update:modelValue'])

const updateValue = (e: Event) => {
  const target = e.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :class="cn(
      'neobrutalism-textarea border-3 border-current rounded-none p-3 w-full outline-none focus:shadow-[0px_0px_0px_2px_currentColor] transition-all duration-100 resize-none',
      { 'opacity-60 cursor-not-allowed': disabled },
      $attrs.class || ''
    )"
    :placeholder="placeholder"
    :disabled="disabled"
    :rows="rows"
    :value="modelValue"
    @input="updateValue"
  />
</template>