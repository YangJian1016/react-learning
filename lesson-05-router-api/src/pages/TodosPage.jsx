import { useEffect, useMemo, useState } from 'react';
import {
  clearDone,
  addTodo,
  getTodos,
  removeTodo,
  toggleTodo,
  getTodoApiMode,
} from '../services/todoApi.js';
import TodoItem from '../components/TodoItem.jsx';

// TodosPage 是第 5 课的主练习页面：
// 重点在“路由页面 + 模拟 API + Hooks 协作”。
function TodosPage() {
  // apiMode：当前 API 模式（mock / real）。
  const apiMode = getTodoApiMode();

  // title：输入框里的任务标题。
  const [title, setTitle] = useState('');
  // priority：新任务的优先级，默认中。
  const [priority, setPriority] = useState('medium');
  // filter：列表筛选条件（全部/进行中/已完成）。
  const [filter, setFilter] = useState('all');
  // keyword：关键字搜索输入。
  const [keyword, setKeyword] = useState('');

  // todos：页面中真正渲染的任务数据。
  const [todos, setTodos] = useState([]);
  // loading：控制“加载中...”提示显示。
  const [loading, setLoading] = useState(true);
  // error：保存请求失败信息。
  const [error, setError] = useState('');

  // 首次进入页面时拉取任务列表（相当于页面加载时请求数据）。
  useEffect(() => {
    // ignore 用于避免“组件卸载后还在 setState”的警告。
    let ignore = false;

    async function load() {
      setLoading(true);
      setError('');

      try {
        // 调用模拟 API 获取列表。
        const list = await getTodos();
        if (!ignore) {
          // 只有组件仍然存在时才更新状态。
          setTodos(list);
        }
      } catch (err) {
        if (!ignore) {
          // 如果 API 报错，给出用户可见提示。
          setError(err.message || '加载失败');
        }
      } finally {
        if (!ignore) {
          // 请求结束后关闭 loading（无论成功或失败）。
          setLoading(false);
        }
      }
    }

    // 立即执行异步加载函数。
    load();

    // 清理函数：当页面切走时，标记 ignore = true。
    return () => {
      ignore = true;
    };
  }, []);

  // 派生数据：根据 keyword + filter 算出可见任务。
  const visibleTodos = useMemo(() => {
    // 忽略前后空格并统一小写，避免大小写影响匹配。
    const q = keyword.trim().toLowerCase();

    return todos.filter((todo) => {
      // 文本匹配：没有关键字则全部通过；有关键字则看标题是否包含。
      const matchText = !q || todo.title.toLowerCase().includes(q);
      // 状态匹配：根据 filter 判断这条 todo 是否应该显示。
      const matchFilter =
        filter === 'all' ||
        (filter === 'active' && !todo.done) ||
        (filter === 'done' && todo.done);

      // 两个条件同时满足才显示。
      return matchText && matchFilter;
    });
  }, [todos, keyword, filter]);

  // 派生数据：统计总数、完成数、进行中数量和高优先级数量。
  const stats = useMemo(() => {
    // 总数。
    const total = todos.length;
    // 已完成数量。
    const done = todos.filter((todo) => todo.done).length;
    // 高优先级数量。
    const high = todos.filter((todo) => todo.priority === 'high').length;

    return {
      total,
      done,
      active: total - done,
      high,
    };
  }, [todos]);

  // 新增任务：先调用 API，再把返回结果放进页面状态。
  async function handleAddTodo(event) {
    // 阻止 form 默认提交刷新页面。
    event.preventDefault();

    // 去掉首尾空格，避免添加空任务。
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    // 调用 API 创建任务。
    const nextTodo = await addTodo({
      title: trimmedTitle,
      priority,
    });

    // 新任务插入列表头部（最新在前）。
    setTodos((prev) => [nextTodo, ...prev]);
    // 清空输入框并重置优先级。
    setTitle('');
    setPriority('medium');
  }

  // 切换完成状态。
  async function handleToggleTodo(id) {
    // 后端（模拟）返回切换后的最新 todo。
    const updated = await toggleTodo(id);
    // 用返回的新对象替换旧对象。
    setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));
  }

  // 删除单条任务。
  async function handleRemoveTodo(id) {
    await removeTodo(id);
    // 本地列表同步移除该任务。
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // 批量清理已完成任务。
  async function handleClearDone() {
    // API 返回被删掉的 id 列表。
    const removedIds = await clearDone();
    // 保留“不在 removedIds 里”的任务。
    setTodos((prev) => prev.filter((todo) => !removedIds.includes(todo.id)));
  }

  return (
    <section className="card page-panel">
      <h2>任务页</h2>
      <p className="hint">这是一个模拟 API 页面，学会“请求数据、加载中、错误处理、更新列表”。</p>
      <p className="hint">当前数据源模式：{apiMode === 'real' ? '真实 API' : '本地 Mock API'}</p>

      <form className="form-row" onSubmit={handleAddTodo}>
        <input
          // 受控输入：value 绑定 state。
          value={title}
          // 输入变化时更新 state。
          onChange={(e) => setTitle(e.target.value)}
          placeholder="输入任务，比如：看完 Router 课程"
        />
        {/* 受控下拉：优先级选择 */}
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
        <button className="primary" type="submit">
          添加任务
        </button>
      </form>

      <div className="stats-row">
        <span>总数：{stats.total}</span>
        <span>进行中：{stats.active}</span>
        <span>已完成：{stats.done}</span>
        <span>高优先级：{stats.high}</span>
      </div>

      <div className="toolbar">
        {/* filter 控制“全部/进行中/已完成” */}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">全部</option>
          <option value="active">只看进行中</option>
          <option value="done">只看已完成</option>
        </select>

        {/* keyword 控制标题搜索 */}
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="按标题关键词筛选"
        />

        <button className="danger" type="button" onClick={handleClearDone}>
          清理已完成
        </button>
      </div>

      {loading ? <p className="hint">加载中...</p> : null}
      {error ? <p className="hint">错误：{error}</p> : null}

      <div className="member-list">
        {/* 只有在“非加载且无错误”时才显示空状态提示 */}
        {!loading && !error && visibleTodos.length === 0 ? (
          <p className="hint">没有匹配的任务</p>
        ) : null}

        {visibleTodos.map((todo) => (
          <TodoItem
            // key 用于 React 高效追踪列表项。
            key={todo.id}
            // 把数据和行为通过 props 传给子组件。
            title={todo.title}
            done={todo.done}
            onToggle={() => handleToggleTodo(todo.id)}
            onRemove={() => handleRemoveTodo(todo.id)}
            priority={todo.priority}
          />
        ))}
      </div>
    </section>
  );
}

export default TodosPage;
