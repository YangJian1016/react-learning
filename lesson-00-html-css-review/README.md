# 第 0 课：HTML/CSS 与 WPF/XAML 快速对照

> 约 30 分钟。你已有 HTML/CSS 基础，本课只做 **概念映射**，不从头教语法。

## 怎么学（建议顺序）

1. **10 分钟** — 读下面「一张表看懂对应关系」
2. **10 分钟** — 用浏览器打开 `index.html`，对照页面效果看源码
3. **10 分钟** — 完成文末 3 个小练习

```bash
# 在本目录运行（可选）
python3 -m http.server 8080
# 访问 http://localhost:8080
```

或直接双击 / 拖拽 `index.html` 到浏览器。

---

## 一张表看懂对应关系

| WPF / XAML | HTML / CSS | 说明 |
|---|---|---|
| `Window` / `Page` | `<html>` + `<body>` | 整个应用窗口 |
| `Grid` | CSS `display: grid` | 行列布局 |
| `StackPanel` | CSS `display: flex; flex-direction: column` | 垂直堆叠 |
| `DockPanel` | Flex + `justify-content` / `align-items` | 靠边对齐 |
| `Border` | `border` + `border-radius` + `padding` | 边框容器 |
| `TextBlock` | `<p>`、`<span>`、`<h1>`~`<h6>` | 文本 |
| `TextBox` | `<input type="text">` | 单行输入 |
| `Button` | `<button>` | 按钮 |
| `Label` | `<label>` | 表单标签 |
| `Image` | `<img src="...">` | 图片 |
| `x:Name="foo"` | `id="foo"` 或 `class="foo"` | 给 JS / CSS 定位用 |
| `Style` / `ResourceDictionary` | CSS 类（`.card`）+ 全局样式 | 复用外观 |
| `Margin="10"` | `margin: 10px` | 外边距 |
| `Padding="10"` | `padding: 10px` | 内边距 |
| `Width` / `Height` | `width` / `height` | 尺寸 |
| `HorizontalAlignment` | `justify-content` / `text-align` | 水平对齐 |
| `VerticalAlignment` | `align-items` / `align-self` | 垂直对齐 |
| `Visibility="Collapsed"` | `display: none` | 隐藏且不占位 |
| `Visibility="Hidden"` | `visibility: hidden` | 隐藏但仍占位 |
| `IsEnabled="False"` | `disabled` 属性 | 禁用控件 |
| `Trigger` / `VisualState` | `:hover`、`:focus`、`:active` | 交互状态样式 |
| `DataTemplate` | （React 里用组件） | 列表项 UI 模板 |
| `ItemsControl` / `ListBox` | `<ul>` + `<li>` 或 JS 渲染 | 列表 |
| Code-behind | `<script>` 或外部 `.js` | 逻辑（第 1 课） |
| MVVM / Binding | React State + Props（第 3 课） | 数据驱动 UI |

---

## 布局：Grid vs Flex

### WPF Grid（你熟悉的）

```xml
<Grid>
  <Grid.RowDefinitions>
    <RowDefinition Height="Auto"/>
    <RowDefinition Height="*"/>
  </Grid.RowDefinitions>
  <TextBlock Grid.Row="0" Text="标题"/>
  <StackPanel Grid.Row="1">...</StackPanel>
</Grid>
```

### CSS Grid（前端等价）

```css
.layout {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 1rem;
}
```

### WPF StackPanel → CSS Flex

```xml
<StackPanel Orientation="Horizontal">
  <Button Content="确定"/>
  <Button Content="取消"/>
</StackPanel>
```

```css
.actions {
  display: flex;
  flex-direction: row;   /* 默认就是 row */
  gap: 0.75rem;
}
```

**记忆口诀：** WPF 用控件名表达布局意图；Web 用 **display** 把普通 `<div>` 变成布局容器。

---

## 样式：ResourceDictionary vs CSS

### WPF

```xml
<Button Style="{StaticResource PrimaryButton}" Content="保存"/>
```

### Web

```html
<button class="btn primary">保存</button>
```

```css
.btn { padding: 0.75rem 1rem; border-radius: 8px; }
.btn.primary { background: #2563eb; color: white; }
.btn.secondary { background: #e5e7eb; color: #374151; }
```

多个类可以叠加：`class="btn primary"` ≈ WPF 里 Style 继承 + Setter。

---

## 选择器：x:Name 的 Web 版

| 目的 | WPF | Web |
|---|---|---|
| JS 找单个元素 | `x:Name="saveBtn"` | `id="save-btn"` → `#save-btn` |
| 样式复用 | `Style TargetType="Button"` | `.btn` 类选择器 |
| 状态样式 | `Trigger Property="IsMouseOver"` | `.btn:hover` |

```javascript
// 第 1 课会详细学
document.querySelector('#save-btn');
document.querySelector('.btn.primary');
```

---

## 本课示例页面结构

打开 `index.html`，对应关系如下：

```
<body>                    ← Window（居中整个页面）
  <main class="card">     ← Border + 内边距 + 圆角阴影
    <header>              ← 标题区（Grid 第一行）
    <section class="form">← 表单区（Grid 第二行，内部 Flex 列）
    <footer class="actions"> ← 按钮行（Flex 横排）
```

在 DevTools（F12）里选中元素，看 **Computed** 面板里的 `display: grid` / `flex`，和 WPF 设计器里看对齐方式是一个思路。

---

## 和 React 的关系（预告）

| 现在（纯 HTML/CSS） | 之后（React） |
|---|---|
| 手写 `<button class="primary">` | `<Button variant="primary">` 组件 |
| 改 DOM 更新 UI | 改 **state**，React 自动重渲染 |
| 多个 HTML 文件 | 一个 SPA，组件树 |

第 0 课只需建立：**HTML 结构 + CSS 样式 + JS 逻辑** 三层分离 —— 这和 WPF 的 XAML + Style + Code-behind 是同一套思路。

---

## 练习（约 10 分钟）

在 `index.html` 和 `style.css` 里动手改：

1. **改主题色**：把 `.btn.primary` 的背景色改成你们产品的主色（例如 `#059669` 绿色）
2. **加一行信息**：在 `.form` 里加一个 `<label>` + `<input type="email">`，仿照现有「姓名」字段
3. **模拟禁用**：给「保存」按钮加上 `disabled` 属性，在 CSS 里为 `button:disabled` 写灰色样式

改完后刷新浏览器即可看到效果。不需要 JS。

---

## 自检清单

- [ ] 能说出 `Grid` 对应 CSS 的什么
- [ ] 能说出 `StackPanel` 对应 Flex 的哪个属性
- [ ] 知道 `x:Name` 在 Web 里通常用 `id` 或 `class`
- [ ] 知道样式复用用 CSS 类，不是 inline 写 everywhere
- [ ] 看过示例页源码，能在 DevTools 里找到 `grid` / `flex`

全部打勾 → 第 0 课完成，可以进入 **第 1 课 JavaScript**（补数组和 fetch）。
