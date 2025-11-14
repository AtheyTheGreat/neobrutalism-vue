<script setup lang="ts">
import { cn } from '../lib/utils'
import { checkboxVariants } from '.'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  checked?: boolean
  disabled?: boolean
  modelValue?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  checked: false,
  disabled: false,
  modelValue: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'change': [value: boolean]
}>()

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const checked = target.checked
  emit('update:modelValue', checked)
  emit('change', checked)
}
</script>

<template>
  <input
    type="checkbox"
    :checked="modelValue !== undefined ? modelValue : checked"
    :disabled="disabled"
    @change="handleChange"
    :class="cn(checkboxVariants(), $attrs.class || '')"
  />
</template>