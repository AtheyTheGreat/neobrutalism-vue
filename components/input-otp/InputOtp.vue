<script setup lang="ts">
import { cn } from '../../lib/utils'
import { ref, onMounted } from 'vue'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  modelValue?: string
  length?: number
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  length: 6,
  disabled: false,
  modelValue: '',
})

const emit = defineEmits(['update:modelValue'])

const inputRefs = ref<HTMLInputElement[]>([])

const updateValue = (index: number, value: string) => {
  if (value.length > 1) {
    value = value.slice(-1) // Only take the last character
  }

  const newValue = modelValue.split('')
  newValue[index] = value
  emit('update:modelValue', newValue.join(''))

  // Move to next input if current is filled
  if (value && index < length - 1) {
    setTimeout(() => {
      if (inputRefs.value[index + 1]) {
        inputRefs.value[index + 1].focus()
      }
    }, 0)
  }
}

const onKeyDown = (index: number, e: KeyboardEvent) => {
  if (e.key === 'Backspace' && !modelValue[index] && index > 0) {
    setTimeout(() => {
      if (inputRefs.value[index - 1]) {
        inputRefs.value[index - 1].focus()
      }
    }, 0)
  } else if (e.key === 'ArrowLeft' && index > 0) {
    setTimeout(() => {
      if (inputRefs.value[index - 1]) {
        inputRefs.value[index - 1].focus()
      }
    }, 0)
  } else if (e.key === 'ArrowRight' && index < length - 1) {
    setTimeout(() => {
      if (inputRefs.value[index + 1]) {
        inputRefs.value[index + 1].focus()
      }
    }, 0)
  }
}
</script>

<template>
  <div :class="cn('neobrutalism-input-otp flex gap-2', $attrs.class || '')">
    <input
      v-for="n in length"
      :key="n"
      ref="inputRefs"
      :class="cn(
        'neobrutalism-input-otp-slot border-3 border-current rounded-none w-12 h-14 text-center text-xl font-bold',
        { 'opacity-60': disabled }
      )"
      :value="modelValue[n-1] || ''"
      :disabled="disabled"
      :maxlength="1"
      @input="updateValue(n-1, ($event.target as HTMLInputElement).value)"
      @keydown="onKeyDown(n-1, $event as KeyboardEvent)"
    />
  </div>
</template>