# 第 7 课：useReducer + 状态建模

## 目标

这一课练的是 reducer 思维：

1. 明确 state 结构（字段怎么拆）
2. 明确 action 设计（type/payload）
3. 用 reducer 统一管理状态变化
4. 在 UI 中通过 dispatch 驱动行为

## 运行

```bash
cd lesson-07-reducer-model
npm install
npm run dev
```

## 当前示例内容

1. 任务新增、切换完成、删除、清空已完成
2. all/active/done 三种筛选
3. 进度统计（完成数/总数）
4. 页面底部显示 state 快照，便于观察 reducer 结果

## 第二节：拆分成真实项目结构

这一节把单文件 reducer 拆成三层：

1. `src/state/taskActions.js`：action 常量 + action creator
2. `src/state/taskReducer.js`：初始状态 + reducer 纯函数
3. `src/context/TaskContext.jsx`：Provider + useTasks（对 UI 暴露语义化方法）

`App.jsx` 现在只负责渲染和调用：

1. 用 `useTasks()` 读取状态和动作
2. 不直接写 `dispatch({ type: '...' })`
3. 不直接关心 reducer 细节

这样做的好处：

1. 组件更薄，便于维护
2. action 命名统一，降低拼写错误概率
3. reducer 可单独测试

## reducer 结构

当前 reducer 支持这些 action：

1. `draft/change`
2. `task/add`
3. `task/toggle`
4. `task/remove`
5. `task/clearDone`
6. `filter/change`

## 课后练习

1. 给 `task/add` 增加优先级选择器（high/medium/low）
2. 增加 `task/edit` action（支持修改标题）
3. 增加 `task/toggleAll` action
4. 尝试把 reducer 抽到单独文件，并写简单单元测试
