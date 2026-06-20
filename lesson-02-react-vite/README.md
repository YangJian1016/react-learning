# 第 2 课：Vite + React 第一个组件

## 目标

从「手写 HTML + JS」过渡到 **React 组件**：

1. 用 Vite 搭建 React 项目
2. 写一个函数组件 `Greeting`
3. 在 `App` 里复用组件，传入不同的 `name`

## 怎么运行

```bash
cd lesson-02-react-vite
npm install
npm run dev
```

终端会显示本地地址（通常是 `http://localhost:5173`），用浏览器打开即可。

---

## 项目结构

```
lesson-02-react-vite/
├── index.html          ← 入口 HTML，只有一个 <div id="root">
├── vite.config.js      ← Vite 配置
├── package.json        ← 依赖和脚本
└── src/
    ├── main.jsx        ← 启动 React，挂载到 #root
    ├── App.jsx         ← 根组件（≈ MainWindow）
    ├── App.css
    ├── index.css       ← 全局样式
    └── components/
        └── Greeting.jsx  ← 第一个组件（≈ UserControl）
```

## WPF 对照

| React | WPF |
|---|---|
| `index.html` + `#root` | `App.xaml` 启动入口 |
| `main.jsx` | `App.xaml.cs` 启动逻辑 |
| `App.jsx` | `MainWindow` |
| `Greeting.jsx` | `UserControl` |
| JSX | XAML（结构 + 嵌入表达式） |
| `className` | `Class` 或 `Style` |
| `{name}` | `{Binding Name}` 或代码里拼字符串 |
| `props` | 构造函数参数 / DependencyProperty |
| `npm run dev` | F5 运行，热更新 |

---

## 核心概念

### 1. 组件 = 函数 + JSX

```jsx
function Greeting({ name }) {
  return <p>你好，{name}！</p>;
}
```

- 组件名首字母 **大写**（`Greeting`，不是 `greeting`）
- 返回的是 **JSX**，不是 HTML 字符串
- `{name}` 在花括号里写 JavaScript 表达式

### 2. 使用组件像用标签

```jsx
<Greeting name="小明" />
<Greeting name="老师" />
```

同一个组件，不同 props → 不同输出。类似 WPF：

```xml
<local:Greeting Name="小明"/>
<local:Greeting Name="老师"/>
```

### 3. 和纯 JS 的区别

| 第 1 课（纯 JS） | 第 2 课（React） |
|---|---|
| `document.querySelector` 找元素 | 组件自己描述 UI |
| `innerHTML = '...'` 手动改 DOM | 改 props / state，React 自动更新 |
| 逻辑和 HTML 分开两个文件 | JSX 把结构和逻辑写在一起 |

---

## 本课重点文件

### `main.jsx` — 启动

```jsx
createRoot(document.getElementById('root')).render(<App />);
```

把 `<App />` 渲染进 `#root`。之后所有 UI 都由 React 管理。

### `Greeting.jsx` — 第一个组件

接收 `name`，返回一段 JSX。逻辑和第 1 课的 `buildGreeting` 类似，但不再手动操作 DOM。

### `App.jsx` — 组合组件

根组件负责布局，把多个 `Greeting` 放在一起。

---

## 练习

1. 再添加一个 `<Greeting name="你的英文名" />`
2. 在 `Greeting` 里加一个 `<span className="tag">来自 React</span>`
3. 新建 `components/TeamMember.jsx`，显示 `{ name, role }`，在 `App` 里渲染 2 个

---

## 自检清单

- [ ] 能说出 `main.jsx`、`App.jsx`、组件各自做什么
- [ ] 能解释 JSX 里 `{name}` 的含义
- [ ] 能独立新建一个组件并在 `App` 中使用
- [ ] 知道 `className` 对应 HTML 的 `class`

全部打勾 → 进入 **第 3 课：Props、State、事件**。
