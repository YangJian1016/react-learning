# 第 3 课：Props、State、事件

## 目标

本课把 React 的三件套连起来：

1. Props：父组件向子组件传数据
2. State：组件内部可变数据
3. 事件：通过输入、点击触发状态更新

## 怎么运行

```bash
cd lesson-03-props-state
npm install
npm run dev
```

终端会显示本地地址（通常是 `http://localhost:5173`），浏览器打开即可。

---

## WPF 对照

| React | WPF |
|---|---|
| `useState` | ViewModel 字段 + PropertyChanged |
| `onChange` / `onClick` | TextChanged / Click |
| `props` | 组件参数 / 依赖属性传参 |
| 列表 `map` 渲染 | ItemsControl + ItemTemplate |

---

## 你会看到什么

页面分为两块：

1. 问候区
- 输入名字后，Greeting 组件实时变化（props + state）
- 点击按钮，计数器增加（click 事件 + state）

2. 成员管理区
- 输入名字和角色，点击添加
- 实时按关键词筛选名字或角色
- 每个成员卡片可删除

---

## 练习

1. 在 TeamMemberCard 中新增入组时间字段并显示
2. 增加一个按钮：一键清空全部成员
3. 让删除按钮先弹窗确认再删除
4. 给筛选增加“仅看前端”复选框

全部完成后，进入第 4 课：Hooks + Todo App。
