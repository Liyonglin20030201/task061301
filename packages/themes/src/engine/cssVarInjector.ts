import type { ThemePreset } from '../presets/types'
import { CSS_VAR_PREFIX } from '@platform/shared'
import { kebabCase } from '@platform/shared'

function flattenTokens(obj: Record<string, unknown>, prefix = ''): Record<string, string> {
  const result: Record<string, string> = {}
  for (const [key, value] of Object.entries(obj)) {
    const varName = prefix ? `${prefix}-${kebabCase(key)}` : kebabCase(key)
    if (typeof value === 'object' && value !== null) {
      Object.assign(result, flattenTokens(value as Record<string, unknown>, varName))
    } else {
      result[varName] = String(value)
    }
  }
  return result
}

export function themeToCssVars(theme: ThemePreset): Record<string, string> {
  const { name: _, ...tokens } = theme
  return flattenTokens(tokens as unknown as Record<string, unknown>, CSS_VAR_PREFIX)
}

export function applyThemeToElement(theme: ThemePreset, el: HTMLElement = document.documentElement) {
  const vars = themeToCssVars(theme)
  for (const [key, value] of Object.entries(vars)) {
    el.style.setProperty(key, value)
  }
}

export function removeThemeFromElement(
  theme: ThemePreset,
  el: HTMLElement = document.documentElement,
) {
  const vars = themeToCssVars(theme)
  for (const key of Object.keys(vars)) {
    el.style.removeProperty(key)
  }
}
