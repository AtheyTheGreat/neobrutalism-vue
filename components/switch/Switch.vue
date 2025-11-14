<script setup lang="ts">
import { cn } from '../lib/utils'
import { switchVariants } from '.'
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
  <button
    role="switch"
    :aria-checked="modelValue !== undefined ? modelValue : checked"
    :data-state="modelValue !== undefined ? modelValue : checked ? 'checked' : 'unchecked'"
    :disabled="disabled"
    @click="() => {
      const newValue = !(modelValue !== undefined ? modelValue : checked);
      emit('update:modelValue', newValue);
      emit('change', newValue);
    }"
    :class="cn(switchVariants(), $attrs.class || '')"
  >
    <span
      class="neobrutalism-base block size-5 rounded-none border-2 border-current shadow-[2px_2px_0px_0px_currentColor] data-[state=checked]:translate-x-full"
      :class="modelValue !== undefined ? modelValue : checked ? 'translate-x-full' : 'translate-x-0'"
    />
  </button>
</template>