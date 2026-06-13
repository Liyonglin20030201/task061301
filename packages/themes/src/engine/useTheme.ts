import { inject, provide, computed, type Ref } from 'vue'
import type { ThemePreset } from '../presets/types'
import { defaultTheme } from '../presets/default'
import { CSS_VAR_PREFIX } from '@platform/shared'
import { kebabCase } from '@platform/shared'

const THEME_INJECTION_KEY = Symbol('platform-theme')

export function useThemeProvide(theme: Ref<ThemePreset>) {
  provide(THEME_INJECTION_KEY, theme)
}

export function useTheme() {
  const theme = inject<Ref<ThemePreset>>(THEME_INJECTION_KEY)

  const currentTheme = computed(() => theme?.value ?? defaultTheme)

  function cssVar(path: string): string {
    return `var(${CSS_VAR_PREFIX}-${kebabCase(path)})`
  }

  return {
    theme: currentTheme,
    cssVar,
  }
}
