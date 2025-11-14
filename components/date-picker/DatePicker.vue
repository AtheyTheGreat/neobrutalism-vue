<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import { ref, computed } from 'vue'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  modelValue?: Date | null
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  open: false,
  modelValue: null,
})

const emit = defineEmits(['update:modelValue', 'update:open'])

// Reactive date state
const currentDate = ref(new Date())

// Array of month names
const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

// Get days in month
const getDaysInMonth = (month: number, year: number) => {
  return new Date(year, month + 1, 0).getDate()
}

// Get first day of month (0 = Sunday, 1 = Monday, etc.)
const getFirstDayOfMonth = (month: number, year: number) => {
  return new Date(year, month, 1).getDay()
}

// Navigate months
const prevMonth = () => {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() - 1,
    1
  )
}

const nextMonth = () => {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() + 1,
    1
  )
}

// Generate calendar days
const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  const daysInMonth = getDaysInMonth(month, year)
  const firstDay = getFirstDayOfMonth(month, year)

  const days = []

  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  // Add days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  return days
})

const selectDate = (day: number | null) => {
  if (day === null) return

  const newDate = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth(),
    day
  )
  emit('update:modelValue', newDate)
  emit('update:open', false)
}

// Format date for display
const formattedDate = computed(() => {
  return props.modelValue ? props.modelValue.toLocaleDateString() : ''
})
</script>

<template>
  <div :class="cn('neobrutalism-date-picker relative inline-block', $attrs.class || '')">
    <input
      :class="cn('neobrutalism-date-picker-input border-3 border-current rounded-none p-3 w-full bg-white cursor-pointer', $attrs.class || '')"
      type="text"
      :value="formattedDate"
      readonly
      @click="$emit('update:open', !open)"
    />

    <div
      v-if="open"
      :class="cn('neobrutalism-date-picker-calendar border-3 border-current rounded-none bg-white absolute z-50 mt-1 w-64')"
    >
      <div class="neobrutalism-date-picker-header p-3 border-b-3 border-current flex justify-between items-center">
        <button :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }))" @click="prevMonth">
          &lt;
        </button>
        <div class="font-bold">{{ monthNames[currentDate.getMonth()] }} {{ currentDate.getFullYear() }}</div>
        <button :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }))" @click="nextMonth">
          &gt;
        </button>
      </div>
      <div class="neobrutalism-date-picker-weekdays grid grid-cols-7 p-2 border-b-3 border-current">
        <div v-for="day in ['S', 'M', 'T', 'W', 'T', 'F', 'S']" :key="day" class="text-center p-1">
          {{ day }}
        </div>
      </div>
      <div class="neobrutalism-date-picker-grid grid grid-cols-7 p-2">
        <div
          v-for="(day, index) in calendarDays"
          :key="index"
          :class="cn(
            'neobrutalism-date-picker-day text-center p-2 cursor-pointer hover:bg-gray-100',
            { 'opacity-50': !day, 'bg-gray-200': day && modelValue &&
              day === modelValue.getDate() &&
              currentDate.getMonth() === modelValue.getMonth() &&
              currentDate.getFullYear() === modelValue.getFullYear() }
          )"
          @click="selectDate(day)"
        >
          {{ day }}
        </div>
      </div>
    </div>
  </div>
</template>