<script setup lang="ts">
import { watch, onMounted, onUnmounted, toRef } from 'vue'
import type { ThemePreset } from '../presets/types'
import { applyThemeToElement, removeThemeFromElement } from './cssVarInjector'
import { useThemeProvide } from './useTheme'

const props = withDefaults(
  defineProps<{
    theme: ThemePreset
    tag?: string
  }>(),
  { tag: 'div' },
)

const themeRef = toRef(props, 'theme')
useThemeProvide(themeRef)

let prevTheme: ThemePreset | null = null

onMounted(() => {
  applyThemeToElement(props.theme)
  prevTheme = props.theme
})

watch(
  () => props.theme,
  (newTheme, oldTheme) => {
    if (oldTheme) removeThemeFromElement(oldTheme)
    applyThemeToElement(newTheme)
    prevTheme = newTheme
  },
)

onUnmounted(() => {
  if (prevTheme) removeThemeFromElement(prevTheme)
})
</script>

<template>
  <component :is="tag">
    <slot />
  </component>
</template>
