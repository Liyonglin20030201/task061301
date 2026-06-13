# Platform UI - 大前端组件研发平台

统一设计语言的企业级组件研发平台，供内部各业务线复用。

## 技术栈

- **框架**: Vue 3 + TypeScript
- **构建**: Vite (Library Mode)
- **文档**: VitePress + Storybook
- **测试**: Vitest + Vue Test Utils
- **包管理**: pnpm workspace (Monorepo)
- **版本**: Changesets
- **CI/CD**: GitHub Actions

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发环境 (Storybook + Docs + 组件 watch)
pnpm dev

# 单独启动
pnpm storybook        # Storybook http://localhost:6006
pnpm docs             # VitePress http://localhost:5173
```

## 常用命令

```bash
pnpm build            # 构建所有包
pnpm test             # 运行测试
pnpm typecheck        # 类型检查
pnpm lint             # 代码检查
pnpm format           # 代码格式化
pnpm gen:component    # 创建新组件 (交互式脚手架)
pnpm changeset        # 添加变更记录
```

## 项目结构

```
├── packages/
│   ├── components/   # @platform/components - 组件库
│   ├── themes/       # @platform/themes - 主题系统
│   ├── shared/       # @platform/shared - 公共工具
│   ├── eslint-config/# 共享 ESLint 配置
│   └── tsconfig/     # 共享 TypeScript 配置
├── apps/
│   ├── docs/         # VitePress 文档站
│   ├── storybook/    # Storybook 组件演示
│   ├── server/       # 后端服务 (Phase 3)
│   └── admin/        # 管理后台 (Phase 3)
├── tools/
│   └── generators/   # 组件脚手架
└── .github/workflows/# CI/CD
```

## 组件开发流程

1. `pnpm gen:component` 创建组件骨架
2. 编写组件逻辑 + CSS Modules 样式
3. 编写 Stories (自动出现在 Storybook)
4. 编写单元测试
5. 提交 PR，CI 自动验证
6. 合并后 `pnpm changeset` 记录变更
7. Release 时自动发布到 npm

## 本地服务 (后端开发)

```bash
docker compose up -d   # 启动 Postgres + Redis + Verdaccio
cp .env.example .env   # 配置环境变量
```
