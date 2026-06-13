# 快速开始

## 环境要求

- Node.js >= 20.0.0
- pnpm >= 9.0.0

## 安装

```bash
pnpm add @platform/components @platform/themes
```

## 基础使用

```vue
<script setup>
import { ThemeProvider, defaultTheme } from '@platform/themes'
import { Button } from '@platform/components'
</script>

<template>
  <ThemeProvider :theme="defaultTheme">
    <Button variant="primary">Hello Platform</Button>
  </ThemeProvider>
</template>
```

## 开发环境

```bash
git clone <repo-url>
cd task061301
pnpm install
pnpm dev
```

启动后：
- Storybook: http://localhost:6006
- 文档站: http://localhost:5173
