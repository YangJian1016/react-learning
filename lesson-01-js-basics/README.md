# 第 1 课：JavaScript 基础

## 目标

通过一个页面练习 JS 核心概念，为 React 打基础：

| 部分 | 内容 | WPF 类比 |
|---|---|---|
| 1 | 变量、函数、事件 | Code-behind、Click 事件 |
| 2 | 数组、`map`、`filter` | `ObservableCollection` + LINQ |
| 3 | `fetch` 异步请求 | `HttpClient.GetAsync` |

## 怎么运行

```bash
cd lesson-01-js-basics
python3 -m http.server 8080
```

访问 `http://localhost:8080`

> 第 3 部分的 fetch 需要网络；若直接打开 `index.html`（`file://`），部分浏览器可能拦截跨域请求，建议用上面的本地服务器。

## 文件分工

| 文件 | 作用 | WPF 类比 |
|---|---|---|
| `index.html` | 页面结构 | XAML 布局 |
| `style.css` | 样式 | ResourceDictionary / Style |
| `main.js` | 逻辑与事件 | Code-behind / ViewModel |

---

## 第 1 部分：变量、函数、事件（复习）

你之前已完成这部分，核心代码在 `main.js` 顶部：

```javascript
const nameInput = document.querySelector('#name-input');  // 找控件
function buildGreeting(name) { ... }                       // 普通函数
greetButton.addEventListener('click', () => { ... });      // 箭头函数 + 事件
message.textContent = greeting;                            // 更新 UI
```

**WPF 对照：**

| JS | WPF |
|---|---|
| `document.querySelector('#id')` | `this.FindName("id")` 或 x:Name 字段 |
| `addEventListener('click', fn)` | `button.Click += fn` |
| `textContent = '...'` | `textBlock.Text = "..."` |

---

## 第 2 部分：数组、map、filter

```javascript
const members = [
  { name: '张三', role: '前端' },
  { name: '李四', role: '后端' },
];

// filter ≈ LINQ .Where()
const visible = members.filter((m) => m.name.includes(keyword));

// map ≈ LINQ .Select()
const html = visible.map((m) => `<li>${m.name}</li>`).join('');
```

**为什么 React 需要这个？** 组件里经常这样渲染列表：

```jsx
{users.map((user) => <li key={user.id}>{user.name}</li>)}
```

打开页面，在「按名字筛选」输入框里打字，观察列表实时过滤。

---

## 第 3 部分：fetch 异步请求

```javascript
async function loadRemoteUsers() {
  const response = await fetch(API_URL);   // 发请求
  const users = await response.json();   // 解析 JSON
  // 用 map 渲染到页面
}
```

**WPF 对照：**

```csharp
// C# / WPF
var users = await httpClient.GetFromJsonAsync<List<User>>(url);
```

点击「加载远程用户」，会从 [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) 拉取 10 个用户并显示。

注意 `try / catch / finally`：请求可能失败，按钮要在 `finally` 里恢复可用。

---

## 练习

### 已完成 ✓

1. 空名字提示：`名字不能为空`
2. 「清空」按钮
3. 名字是 `老师` 时的特殊问候

### 新练习

4. 在 `members` 数组里再加 2 个成员，刷新后确认列表更新
5. 给筛选加上 **按角色过滤**：下拉框选「前端/后端/测试/产品」，只显示对应角色
6. fetch 成功后，在状态文字里显示 **第一个用户的 city**（数据在 `user.address.city`）

---

## 自检清单

- [ ] 能解释 `const` 和 `function` 的用途
- [ ] 能说出 `map` 和 `filter` 各做什么（对应 LINQ 的 Select / Where）
- [ ] 能说出 `fetch` + `await` 的基本流程
- [ ] 能在 DevTools Console（F12）里看到网络请求
- [ ] 完成练习 4–6

全部打勾 → 第 1 课完成，进入 **第 2 课：Vite + React 第一个组件**。
