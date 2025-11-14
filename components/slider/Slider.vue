<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  modelValue?: number
  min?: number
  max?: number
  step?: number
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
})

const emit = defineEmits(['update:modelValue'])

const updateValue = (e: Event) => {
  const target = e.target as HTMLInputElement
  emit('update:modelValue', Number(target.value))
}
</script>

<template>
  <div :class="cn('neobrutalism-slider flex flex-col gap-2', $attrs.class || '')">
    <input
      type="range"
      :class="cn(
        'neobrutalism-slider-input appearance-none w-full h-2 bg-current rounded-none cursor-pointer',
        { 'opacity-60 cursor-not-allowed': disabled }
      )"
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      @input="updateValue"
    />
    <div class="neobrutalism-slider-value text-center font-bold">
      {{ modelValue }}
    </div>
  </div>
</template>