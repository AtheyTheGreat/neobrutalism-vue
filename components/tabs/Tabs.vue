<script setup lang="ts">
import { cn } from '../../lib/utils'
import type { HTMLAttributes } from 'vue'

interface TabItem {
  value: string
  label: string
}

interface Props {
  class?: HTMLAttributes['class']
  modelValue?: string
  items?: TabItem[]
  orientation?: 'horizontal' | 'vertical'
}

withDefaults(defineProps<Props>(), {
  items: () => [],
  orientation: 'horizontal',
  modelValue: '',
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div :class="cn('neobrutalism-tabs', $attrs.class || '')">
    <div 
      :class="cn(
        'neobrutalism-tabs-list flex gap-1 border-b-3 border-current',
        { 'flex-col': orientation === 'vertical' },
        $attrs.class || ''
      )"
    >
      <button
        v-for="item in items"
        :key="item.value"
        :class="cn(
          'neobrutalism-tabs-trigger px-4 py-2 font-bold border-3 border-current',
          { 'bg-current text-white': modelValue === item.value },
          $attrs.class || ''
        )"
        :data-value="item.value"
        @click="emit('update:modelValue', item.value)"
      >
        {{ item.label }}
      </button>
    </div>
    <div class="neobrutalism-tabs-content mt-4">
      <slot />
    </div>
  </div>
</template>