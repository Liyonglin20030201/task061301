<script setup lang="ts">
import { computed } from 'vue'
import type { Size, Variant } from '@platform/shared'
import { classNames } from '@platform/shared'
import styles from './button.module.css'

export interface ButtonProps {
  variant?: Variant
  size?: Size
  disabled?: boolean
  loading?: boolean
  block?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'medium',
  disabled: false,
  loading: false,
  block: false,
  type: 'button',
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const classes = computed(() =>
  classNames(
    styles.button,
    styles[props.variant],
    styles[props.size],
    { [styles.disabled]: props.disabled || props.loading },
    { [styles.loading]: props.loading },
    { [styles.block]: props.block },
  ),
)

function handleClick(event: MouseEvent) {
  if (props.disabled || props.loading) return
  emit('click', event)
}
</script>

<template>
  <button :class="classes" :type="type" :disabled="disabled || loading" @click="handleClick">
    <slot v-if="loading" name="loading">
      <span class="pl-button-spinner">...</span>
    </slot>
    <slot v-if="$slots.icon && !loading" name="icon" />
    <slot />
  </button>
</template>
