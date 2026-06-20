// 从 react 包里导入 3 个 Hook：
// useEffect 用来处理副作用；
// useMemo 用来缓存计算结果；
// useState 用来保存会变化的数据。
import { useEffect, useMemo, useState } from 'react';
// 导入 TodoItem 子组件，用来渲染单条待办。
import TodoItem from './components/TodoItem.jsx';
// 导入当前组件的样式文件。
import './App.css';

// 定义 localStorage 的 key。
// 以后读写本地存储时都用这个字符串，方便统一管理。
const STORAGE_KEY = 'lesson-04-todos';

// App 是根组件。
// 组件名首字母大写，React 会把它当成自定义组件。
function App() {
  // title 是输入框里的内容。
  // setTitle 是修改 title 的函数。
  const [title, setTitle] = useState('');
  // filter 保存筛选条件。
  // 默认值是 all，表示显示全部。
  const [filter, setFilter] = useState('all');
  // keyword 保存搜索关键词。
  const [keyword, setKeyword] = useState('');

  // todos 保存待办数组。
  // 这里传一个函数给 useState，表示“懒加载初始化”。
  // 这个函数只会在组件第一次渲染时执行。
  const [todos, setTodos] = useState(() => {
    // 从 localStorage 读取字符串数据。
    const raw = localStorage.getItem(STORAGE_KEY);
    // 如果本地没有数据，直接返回空数组。
    if (!raw) {
      return [];
    }

    try {
      // JSON.parse 把字符串转成 JavaScript 对象或数组。
      const parsed = JSON.parse(raw);
      // Array.isArray 用来判断是不是数组。
      // 如果是数组就返回，不是数组就返回空数组。
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      // 如果 JSON 解析失败，说明本地数据损坏，直接忽略。
      return [];
    }
  });

  const [priority, setPriority] = useState('medium');

  // useEffect 用来处理副作用。
  // 这里的副作用是：每次 todos 变化后，把它保存到 localStorage。
  useEffect(() => {
    // JSON.stringify 把数组转成字符串，才能写入 localStorage。
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    // 依赖数组 [todos] 表示：只有 todos 变了，才重新执行这个 effect。
  }, [todos]);

  // useMemo 用来缓存计算结果。
  // visibleTodos 是“根据筛选条件算出来的可见待办”。
  const visibleTodos = useMemo(() => {
    // keyword 去除前后空格并转小写，便于不区分大小写比较。
    const q = keyword.trim().toLowerCase();

    // filter 会遍历 todos，并返回满足条件的新数组。
    return todos.filter((todo) => {
      // 如果没有关键词，或者标题包含关键词，就算匹配文本。
      const matchText = !q || todo.title.toLowerCase().includes(q);
      // 根据筛选条件判断当前 todo 是否满足状态要求。
      const matchFilter =
        filter === 'all' ||
        (filter === 'active' && !todo.done) ||
        (filter === 'done' && todo.done);

      // 两个条件都满足，才保留这个待办。
      return matchText && matchFilter;
    });
    // 依赖数组表示：todos、keyword、filter 任意一个变化，都要重新计算。
  }, [todos, keyword, filter]);

  // 统计信息也是根据 todos 算出来的派生数据。
  const stats = useMemo(() => {
    // todos.length 是数组长度。
    const total = todos.length;
    // filter 统计 done 为 true 的待办数量。
    const done = todos.filter((todo) => todo.done).length;
    const high = todos.filter((todo) => todo.priority === 'high').length;
    // 返回一个对象，里面保存总数、已完成数、进行中数。
    return {
      total,
      done,
      active: total - done,
      high,
    };
    // 只要 todos 变了，就重新计算统计数据。
  }, [todos]);

  // 提交表单时调用这个函数。
  function handleAddTodo(event) {
    // 阻止表单默认提交行为，避免页面刷新。
    event.preventDefault();

    // trim() 去掉前后空格。
    const trimmedTitle = title.trim();
    // 如果输入为空，直接结束，不新增待办。
    if (!trimmedTitle) {
      return;
    }

    // 组装一个新的待办对象。
    const nextTodo = {
      // Date.now() 生成一个简单 id。
      id: Date.now(),
      // title 保存待办标题。
      title: trimmedTitle,
      // done 表示是否完成，初始是 false。
      done: false,
      // createdAt 保存创建时间的 ISO 字符串。
      createdAt: new Date().toISOString(),
      // priority 保存优先级。
      priority,
    };

    // 用函数式更新把新待办放到数组最前面。
    setTodos((prev) => [nextTodo, ...prev]);
    // 清空输入框，方便继续输入下一条。
    setTitle('');
  }

  // 切换某一条待办的完成状态。
  function handleToggleTodo(id) {
    // map 会遍历数组，返回一个新数组。
    setTodos((prev) =>
      // 如果 todo.id 等于传入的 id，就返回一个新对象并反转 done。
      // 否则原样返回当前 todo。
      prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    );
  }

  // 删除某一条待办。
  function handleRemoveTodo(id) {
    // filter 过滤掉 id 匹配的那一项。
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // 清理所有已完成待办。
  function handleClearDone() {
    // 只保留 done 为 false 的项。
    setTodos((prev) => prev.filter((todo) => !todo.done));
  }

  // return 后面就是 JSX，表示页面长什么样。
  return (
    // 最外层容器。
    <main className="page">
      {/* 第一块卡片：标题 + 新增待办 + 统计 */}
      <section className="card">
        <h1>第 4 课：Hooks + Todo App</h1>
        <p className="hint">本课重点：useState、useMemo、useEffect 的协作。</p>

        {/* 表单提交时触发 handleAddTodo */}
        <form className="form-row" onSubmit={handleAddTodo}>
          {/* 受控输入框：value 由 state 控制，onChange 负责更新 state */}
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="输入待办内容，例如：完成 Hook 练习"
          />
          {/* 优先级字段， 高/中/低 */}
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
          </select>
          {/* type="submit" 表示按钮点击后提交表单 */}
          <button className="primary" type="submit">
            添加待办
          </button>
        </form>

        {/* 展示统计信息 */}
        <div className="stats-row">
          <span>总数：{stats.total}</span>
          <span>进行中：{stats.active}</span>
          <span>已完成：{stats.done}</span>
          <span>高优先级：{stats.high}</span>
        </div>
      </section>

      {/* 第二块卡片：待办列表和筛选 */}
      <section className="card">
        <h2>待办列表</h2>

        {/* 工具栏：筛选 + 搜索 + 清理按钮 */}
        <div className="toolbar">
          {/* 下拉选择框：切换全部 / 进行中 / 已完成 */}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">全部</option>
            <option value="active">只看进行中</option>
            <option value="done">只看已完成</option>
          </select>

          {/* 搜索框：根据标题关键词过滤 */}
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="按标题关键词筛选"
          />

          {/* 普通按钮，不提交表单，所以 type="button" */}
          <button className="danger" type="button" onClick={handleClearDone}>
            清理已完成
          </button>
        </div>

        {/* 待办列表区域 */}
        <div className="member-list">
          {/* 三元表达式：如果没有数据就显示提示，否则渲染列表 */}
          {visibleTodos.length === 0 ? (
            <p className="hint">没有匹配的待办项</p>
          ) : (
            // map 会把数组里的每一项转换成一个 TodoItem 组件。
            visibleTodos.map((todo) => (
              <TodoItem
                // key 是列表渲染必需的唯一标识。
                key={todo.id}
                // 把标题传给子组件。
                title={todo.title}
                // 把完成状态传给子组件。
                done={todo.done}
                // 传入切换完成状态的回调函数。
                onToggle={() => handleToggleTodo(todo.id)}
                // 传入删除回调函数。
                onRemove={() => handleRemoveTodo(todo.id)}
                // 传入优先级。
                priority={todo.priority}
              />
            ))
          )}
        </div>
      </section>
    </main>
  );
}

// 导出 App 组件，供 main.jsx 挂载使用。
export default App;
