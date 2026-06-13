import type { ThemePreset } from './types'
import { darkColors } from '../tokens/colors'
import { spacing, radius } from '../tokens/spacing'
import { typography } from '../tokens/typography'

export const darkTheme: ThemePreset = {
  name: 'dark',
  colors: darkColors,
  spacing,
  radius,
  typography,
}
