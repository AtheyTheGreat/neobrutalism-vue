<script setup lang="ts">
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import { ref, computed } from 'vue'
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  modelValue?: Date
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => new Date(),
})

const emit = defineEmits(['update:modelValue'])

// Reactive date state
const currentDate = ref<Date>(new Date(props.modelValue))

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
}
</script>

<template>
  <div :class="cn('neobrutalism-calendar border-3 border-current rounded-none bg-white', $attrs.class || '')">
    <div class="neobrutalism-calendar-header p-4 border-b-3 border-current flex justify-between items-center">
      <button :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }))" @click="prevMonth">
        &lt;
      </button>
      <div class="font-bold text-center">
        {{ monthNames[currentDate.getMonth()] }} {{ currentDate.getFullYear() }}
      </div>
      <button :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }))" @click="nextMonth">
        &gt;
      </button>
    </div>
    <div class="neobrutalism-calendar-weekdays grid grid-cols-7 p-2 border-b-3 border-current">
      <div v-for="day in ['S', 'M', 'T', 'W', 'T', 'F', 'S']" :key="day" class="text-center p-2">
        {{ day }}
      </div>
    </div>
    <div class="neobrutalism-calendar-grid grid grid-cols-7 p-2">
      <div
        v-for="(day, index) in calendarDays"
        :key="index"
        :class="cn(
          'neobrutalism-calendar-day text-center p-2 cursor-pointer hover:bg-gray-100',
          {
            'opacity-50': !day,
            'bg-gray-200': day && day === props.modelValue.getDate()
              && currentDate.getMonth() === props.modelValue.getMonth()
              && currentDate.getFullYear() === props.modelValue.getFullYear()
          }
        )"
        @click="selectDate(day)"
      >
        {{ day }}
      </div>
    </div>
  </div>
</template>