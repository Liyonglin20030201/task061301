import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Platform UI',
  description: '大前端组件研发平台文档',
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/getting-started' },
      { text: '组件', link: '/components/button' },
      { text: 'Storybook', link: 'http://localhost:6006', target: '_blank' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '安装', link: '/guide/installation' },
            { text: '主题配置', link: '/guide/theming' },
          ],
        },
      ],
      '/components/': [
        {
          text: '通用组件',
          items: [{ text: 'Button 按钮', link: '/components/button' }],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: '#' }],
  },
})
