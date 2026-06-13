export default function (plop) {
  plop.setGenerator('component', {
    description: '创建新组件',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: '组件名称 (PascalCase, 例如 DatePicker):',
      },
      {
        type: 'list',
        name: 'category',
        message: '组件分类:',
        choices: ['通用', '数据录入', '数据展示', '反馈', '导航', '布局'],
      },
    ],
    actions: [
      {
        type: 'add',
        path: '../../packages/components/src/{{kebabCase name}}/{{pascalCase name}}.vue',
        templateFile: 'templates/Component.vue.hbs',
      },
      {
        type: 'add',
        path: '../../packages/components/src/{{kebabCase name}}/{{kebabCase name}}.module.css',
        templateFile: 'templates/style.module.css.hbs',
      },
      {
        type: 'add',
        path: '../../packages/components/src/{{kebabCase name}}/index.ts',
        templateFile: 'templates/index.ts.hbs',
      },
      {
        type: 'add',
        path: '../../packages/components/src/{{kebabCase name}}/{{pascalCase name}}.spec.ts',
        templateFile: 'templates/spec.ts.hbs',
      },
      {
        type: 'add',
        path: '../../packages/components/src/{{kebabCase name}}/{{pascalCase name}}.stories.ts',
        templateFile: 'templates/stories.ts.hbs',
      },
      {
        type: 'append',
        path: '../../packages/components/src/index.ts',
        template: "export { {{pascalCase name}}, type {{pascalCase name}}Props } from './{{kebabCase name}}'",
      },
    ],
  })
}
