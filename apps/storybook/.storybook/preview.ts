import type { Preview } from '@storybook/vue3'
import { setup } from '@storybook/vue3'
import { defaultTheme, applyThemeToElement } from '@platform/themes'

setup(() => {
  applyThemeToElement(defaultTheme)
})

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
