# 安装

## 使用 pnpm

```bash
pnpm add @platform/components @platform/themes
```

## 使用 npm

```bash
npm install @platform/components @platform/themes
```

## 全量引入

```ts
import { createApp } from 'vue'
import { Button } from '@platform/components'
import '@platform/components/styles'

const app = createApp(App)
app.component('PlButton', Button)
```

## 按需引入

组件库支持 tree-shaking，直接从包中导入需要的组件即可：

```ts
import { Button } from '@platform/components'
```

Vite 会自动只打包你使用到的组件代码。

## TypeScript 支持

类型定义随包分发，无需额外安装 `@types` 包。

```ts
import type { ButtonProps } from '@platform/components'
```
