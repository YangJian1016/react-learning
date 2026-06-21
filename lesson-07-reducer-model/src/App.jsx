import { useMemo } from 'react';
import { TaskProvider, useTasks } from './context/TaskContext.jsx';
import { FILTERS } from './state/taskActions.js';
import './App.css';

function TaskModule() {
  // 第二节结构：组件只消费 context，不直接持有 reducer 细节。
  const { state, changeDraft, addTask, toggleTask, removeTask, clearDone, changeFilter } = useTasks();

  // useMemo：仅在依赖变化时重新计算，避免无意义重复计算。
  const visibleTasks = useMemo(() => {
    // active：只看未完成。
    if (state.filter === FILTERS.ACTIVE) return state.tasks.filter((task) => !task.done);
    // done：只看已完成。
    if (state.filter === FILTERS.DONE) return state.tasks.filter((task) => task.done);
    // all：显示全部。
    return state.tasks;
  }, [state.filter, state.tasks]);

  // 统计完成数（派生数据，不放进源状态）。
  const doneCount = useMemo(() => state.tasks.filter((task) => task.done).length, [state.tasks]);

  // 活跃数 = 总数 - 完成数。
  const activeCount = state.tasks.length - doneCount;

  // 模板字符串语法：把数字拼成“x/y”展示文案。
  const progressText = `${doneCount}/${state.tasks.length || 0}`;

  // 事件处理函数只发 action，不直接改 state。
  function handleAddTask() {
    addTask('medium');
  }

  return (
    <main className="app-shell">
      <section className="card hero-card">
        <p className="eyebrow">第 7 课</p>
        <h1>useReducer + 状态建模</h1>
        <p className="hint">把任务模块拆成 state + action，用 reducer 集中管理状态变化。</p>
        <div className="stats-row">
          <span>总任务：{state.tasks.length}</span>
          <span>待完成：{activeCount}</span>
          <span>完成进度：{progressText}</span>
        </div>
      </section>

      <section className="card">
        <h2>输入与动作</h2>
        <p className="hint">每次按钮点击都 dispatch 一个 action，真正改状态的逻辑在 reducer 里。</p>
        <div className="task-form">
          <input
            // 受控组件：value 由 state 驱动。
            value={state.draft}
            // 输入时发 draft/change action，同步更新 state.draft。
            onChange={(e) => changeDraft(e.target.value)}
            placeholder="输入任务内容"
          />
          {/* 点击新增：触发 task/add，由 reducer 决定如何入库 */}
          <button className="primary" type="button" onClick={handleAddTask}>
            新增任务
          </button>
          {/* 点击清空：触发 task/clearDone，批量删除已完成项 */}
          <button className="danger" type="button" onClick={clearDone}>
            清空已完成
          </button>
        </div>
      </section>

      <section className="card">
        <h2>筛选与列表</h2>
        <div className="filter-row">
          <button
            // className 三元：当前筛选按钮高亮。
            className={state.filter === FILTERS.ALL ? 'secondary active' : 'secondary'}
            type="button"
            onClick={() => changeFilter(FILTERS.ALL)}
          >
            全部
          </button>
          <button
            className={state.filter === FILTERS.ACTIVE ? 'secondary active' : 'secondary'}
            type="button"
            onClick={() => changeFilter(FILTERS.ACTIVE)}
          >
            未完成
          </button>
          <button
            className={state.filter === FILTERS.DONE ? 'secondary active' : 'secondary'}
            type="button"
            onClick={() => changeFilter(FILTERS.DONE)}
          >
            已完成
          </button>
        </div>

        <ul className="task-list">
          {/* 列表渲染：map 把每条任务映射为一个 li */}
          {visibleTasks.map((task) => (
            // key 用于让 React 稳定追踪每个列表项。
            <li key={task.id} className="task-item">
              <label>
                <input
                  type="checkbox"
                  // checked 由状态驱动：true 勾选，false 不勾选。
                  checked={task.done}
                  // 勾选变化派发 toggle，不在这里直接改 task.done。
                  onChange={() => toggleTask(task.id)}
                />
                {/* 条件 class：已完成任务加删除线样式 */}
                <span className={task.done ? 'done' : ''}>{task.title}</span>
              </label>
              <div className="task-meta">
                {/* 模板字符串拼 class：priority-high / medium / low */}
                <span className={`badge priority-${task.priority}`}>{task.priority}</span>
                <button className="danger" type="button" onClick={() => removeTask(task.id)}>
                  删除
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>当前状态快照</h2>
        <p className="hint">观察 reducer 的 state 结构，理解“状态建模”这件事。</p>
        {/* JSON.stringify(state, null, 2)：格式化输出，便于教学观察 */}
        <pre className="state-preview">{JSON.stringify(state, null, 2)}</pre>
      </section>
    </main>
  );
}

function App() {
  return (
    <TaskProvider>
      <TaskModule />
    </TaskProvider>
  );
}

export default App;
