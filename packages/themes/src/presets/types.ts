import type { ColorTokens } from '../tokens/colors'
import type { SpacingTokens, RadiusTokens } from '../tokens/spacing'
import type { TypographyTokens } from '../tokens/typography'

export interface ThemePreset {
  name: string
  colors: ColorTokens
  spacing: SpacingTokens
  radius: RadiusTokens
  typography: TypographyTokens
}
