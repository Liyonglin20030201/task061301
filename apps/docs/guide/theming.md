# 主题配置

## 设计令牌

平台使用设计令牌（Design Tokens）统一管理所有视觉属性，包括：

- **颜色** - 主题色、功能色、文本色、背景色
- **间距** - xs / sm / md / lg / xl / xxl
- **圆角** - none / sm / md / lg / full
- **字体** - 字号、字重、行高

## 使用 ThemeProvider

在应用根组件中使用 `ThemeProvider`：

```vue
<script setup>
import { ThemeProvider, defaultTheme, darkTheme } from '@platform/themes'
import { ref } from 'vue'

const currentTheme = ref(defaultTheme)

function toggleTheme() {
  currentTheme.value = currentTheme.value === defaultTheme ? darkTheme : defaultTheme
}
</script>

<template>
  <ThemeProvider :theme="currentTheme">
    <button @click="toggleTheme">切换主题</button>
    <slot />
  </ThemeProvider>
</template>
```

## 自定义主题

创建自定义主题预设：

```ts
import { defaultTheme } from '@platform/themes'
import type { ThemePreset } from '@platform/themes'

const customTheme: ThemePreset = {
  ...defaultTheme,
  name: 'custom',
  colors: {
    ...defaultTheme.colors,
    primary: '#7c3aed',
    primaryHover: '#8b5cf6',
    primaryActive: '#6d28d9',
  },
}
```

## 在组件中使用主题

```vue
<script setup>
import { useTheme } from '@platform/themes'

const { theme, cssVar } = useTheme()
</script>

<template>
  <div :style="{ color: cssVar('colors-primary') }">
    当前主题: {{ theme.name }}
  </div>
</template>
```

## CSS 变量命名规则

所有 CSS 变量使用 `--platform-` 前缀：

| 令牌路径 | CSS 变量 |
|---------|---------|
| colors.primary | `--platform-colors-primary` |
| spacing.md | `--platform-spacing-md` |
| radius.lg | `--platform-radius-lg` |
| typography.fontSizeMd | `--platform-typography-font-size-md` |
