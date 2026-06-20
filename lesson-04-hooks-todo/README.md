# 第 4 课：Hooks + Todo App

## 目标

用一个 Todo 小项目练会 3 个 Hook：

1. useState：管理输入、筛选、列表状态
2. useMemo：缓存筛选结果和统计数据
3. useEffect：把 Todo 持久化到 localStorage

## 怎么运行

```bash
cd lesson-04-hooks-todo
npm install
npm run dev
```

终端会显示本地地址（通常是 `http://localhost:5173`），浏览器打开即可。

---

## 页面功能

1. 添加待办
2. 勾选完成/取消完成
3. 删除单条待办
4. 按状态筛选（全部/进行中/已完成）
5. 按关键词搜索
6. 清理已完成项
7. 刷新后自动保留数据（localStorage）

---

## WPF 对照

| React | WPF |
|---|---|
| useState | ViewModel 可变字段 + PropertyChanged |
| useMemo | 派生属性/缓存计算结果 |
| useEffect | Loaded/Unloaded 时机里的副作用逻辑 |
| localStorage | 本地配置或轻量缓存 |
| map 渲染 | ItemsControl + ItemTemplate |

## 练习

1. 给每个 Todo 增加优先级（高/中/低）
2. 新增“仅显示今天创建”的过滤
3. 增加“全选完成”按钮
4. 在页面底部显示最近一次更新时间

---

完成以上练习后，进入第 5 课：Router + API。
