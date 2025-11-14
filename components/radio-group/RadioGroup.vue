<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface RadioOption {
  value: string
  label: string
}

interface Props {
  class?: HTMLAttributes['class']
  modelValue?: string
  options?: RadioOption[]
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  options: () => [],
  disabled: false,
  modelValue: '',
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div :class="cn('neobrutalism-radio-group flex flex-col gap-2', $attrs.class || '')">
    <label
      v-for="option in options"
      :key="option.value"
      :class="cn(
        'neobrutalism-radio-item flex items-center gap-2 p-2 border-3 border-current cursor-pointer',
        { 'opacity-50 cursor-not-allowed': disabled }
      )"
    >
      <input
        type="radio"
        :value="option.value"
        :checked="modelValue === option.value"
        :disabled="disabled"
        :class="cn('neobrutalism-radio-input hidden')"
        @change="!disabled && emit('update:modelValue', option.value)"
      />
      <div
        :class="cn(
          'neobrutalism-radio-visual w-5 h-5 rounded-full border-3 border-current flex items-center justify-center',
          { 'bg-current': modelValue === option.value }
        )"
      >
        <div
          v-if="modelValue === option.value"
          :class="cn('w-2 h-2 rounded-full bg-white')"
        />
      </div>
      <span>{{ option.label }}</span>
    </label>
  </div>
</template>