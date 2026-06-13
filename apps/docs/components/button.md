# Button 按钮

常用的操作按钮。

## 基础用法

```vue
<template>
  <Button variant="primary">主要按钮</Button>
  <Button variant="secondary">次要按钮</Button>
  <Button variant="outline">轮廓按钮</Button>
  <Button variant="ghost">幽灵按钮</Button>
  <Button variant="danger">危险按钮</Button>
</template>
```

## 尺寸

```vue
<template>
  <Button size="small">小</Button>
  <Button size="medium">中</Button>
  <Button size="large">大</Button>
</template>
```

## 禁用状态

```vue
<template>
  <Button disabled>禁用</Button>
</template>
```

## 加载状态

```vue
<template>
  <Button loading>加载中</Button>
</template>
```

## 块级按钮

```vue
<template>
  <Button block>占满宽度</Button>
</template>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| variant | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'primary'` | 按钮样式变体 |
| size | `'small' \| 'medium' \| 'large'` | `'medium'` | 按钮尺寸 |
| disabled | `boolean` | `false` | 是否禁用 |
| loading | `boolean` | `false` | 是否加载中 |
| block | `boolean` | `false` | 是否为块级元素 |
| type | `'button' \| 'submit' \| 'reset'` | `'button'` | 原生 type 属性 |

### Events

| 事件 | 参数 | 说明 |
|------|------|------|
| click | `(event: MouseEvent)` | 点击时触发（禁用和加载状态下不触发） |

### Slots

| 插槽 | 说明 |
|------|------|
| default | 按钮内容 |
| icon | 图标区域 |
| loading | 自定义加载指示器 |

## 在 Storybook 中预览

<a href="http://localhost:6006/?path=/docs/components-button--docs" target="_blank">
  打开 Storybook 交互预览 →
</a>
