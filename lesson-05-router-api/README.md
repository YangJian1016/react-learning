# 第 5 课：Router + API

## 目标

用一个小项目练会路由和 API 思维：

1. `react-router-dom`：页面切换与导航
2. API 分层：页面层与数据访问层分离
3. 异步状态：`loading` / `error` / 数据渲染
4. 双模式数据源：`mock` 与 `real` 可切换

## 快速运行

```bash
cd lesson-05-router-api
npm install
npm run dev
```

终端会显示本地地址（通常是 `http://localhost:5173` 或 `http://localhost:5174`）。

## API 双模式说明

数据源在 [src/services/todoApi.js](src/services/todoApi.js) 中通过环境变量切换。

### 模式 1：`mock`（默认）

- 不需要后端
- 数据保存在 `localStorage`
- 适合学习和本地演示

环境变量（可省略，默认就是 `mock`）：

```env
VITE_TODO_API_MODE=mock
```

### 模式 2：`real`

- 连接真实后端
- 需要提供 API 基础地址

环境变量示例：

```env
VITE_TODO_API_MODE=real
VITE_TODO_API_BASE_URL=http://localhost:3000
```

当前实现默认后端契约：

1. `GET /todos`
2. `POST /todos`
3. `GET /todos/:id`
4. `PATCH /todos/:id`
5. `DELETE /todos/:id`

## 页面功能

1. 任务页 / 统计页路由切换
2. 异步加载任务列表
3. 添加、勾选、删除、清理已完成
4. 按状态筛选（全部/进行中/已完成）
5. 按关键词搜索
6. loading / error 反馈

## WPF 对照

| React | WPF |
|---|---|
| BrowserRouter | Window 导航容器 |
| Route / NavLink | Frame + NavigationUI |
| useEffect 拉取数据 | 页面 Loaded 后调用服务 |
| service 层（todoApi） | Repository / Service 层 |
| map 渲染 | ItemsControl + ItemTemplate |

## 练习建议

1. 把 `mock` 模式换成 `real` 并接通后端
2. 为失败场景加“重试”按钮
3. 增加详情页（如 `/todos/:id`）
4. 给统计页接入真实统计接口
