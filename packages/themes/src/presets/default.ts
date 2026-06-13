import type { ThemePreset } from './types'
import { lightColors } from '../tokens/colors'
import { spacing, radius } from '../tokens/spacing'
import { typography } from '../tokens/typography'

export const defaultTheme: ThemePreset = {
  name: 'default',
  colors: lightColors,
  spacing,
  radius,
  typography,
}
