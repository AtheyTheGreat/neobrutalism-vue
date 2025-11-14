<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface Option {
  value: string
  label: string
}

interface Props {
  class?: HTMLAttributes['class']
  modelValue?: string
  options?: Option[]
  placeholder?: string
  disabled?: boolean
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  options: () => [],
  disabled: false,
  open: false,
})

const emit = defineEmits(['update:modelValue', 'update:open'])

const selectOption = (option: Option) => {
  if (!props.disabled) {
    emit('update:modelValue', option.value)
    emit('update:open', false)
  }
}

const toggleOpen = () => {
  if (!props.disabled) {
    emit('update:open', !props.open)
  }
}
</script>

<template>
  <div :class="cn('neobrutalism-combobox relative w-full', $attrs.class || '')">
    <div
      :class="cn(
        'neobrutalism-combobox-trigger border-3 border-current rounded-none bg-white p-3 flex justify-between items-center cursor-pointer',
        { 'opacity-60 cursor-not-allowed': disabled }
      )"
      @click="toggleOpen"
    >
      <span v-if="modelValue">{{ options.find(opt => opt.value === modelValue)?.label }}</span>
      <span v-else class="text-gray-500">{{ placeholder || 'Select an option' }}</span>
      <svg
        class="w-5 h-5 ml-2 transform transition-transform duration-200"
        :class="{ 'rotate-180': open }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M19 9l-7 7-7-7" />
      </svg>
    </div>

    <div
      v-show="open"
      :class="cn('neobrutalism-combobox-content border-3 border-current rounded-none bg-white mt-1 absolute z-10 w-full max-h-60 overflow-auto')"
    >
      <div
        v-for="option in options"
        :key="option.value"
        :class="cn(
          'neobrutalism-combobox-option p-3 cursor-pointer hover:bg-gray-100',
          { 'bg-gray-200': modelValue === option.value }
        )"
        @click="selectOption(option)"
      >
        {{ option.label }}
      </div>
    </div>
  </div>
</template>